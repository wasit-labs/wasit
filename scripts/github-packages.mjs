#!/usr/bin/env node
/**
 * Packs @wasit-dev/core, cli and server and, with --publish, uploads them to GitHub Packages
 * (https://npm.pkg.github.com) next to their npm copy.
 *
 * GitHub Packages requires a package's scope to equal the name of the account that owns the
 * repository, and the organization is wasit-labs, so the copies there are named
 * @wasit-labs/core, @wasit-labs/cli and @wasit-labs/server. The npm packages keep @wasit-dev.
 * This script makes the copies from the very tarballs `npm pack` builds, and changes nothing but
 * the scope: the package name, the dependency keys of package.json, and a module specifier that is
 * exactly "@wasit-dev/<package>" (optionally with a sub-path) in the compiled .js and .d.ts files.
 * Prose, help text and READMEs are left as they are. Anything else that still names the old scope
 * as a specifier fails the run.
 *
 * Usage: node scripts/github-packages.mjs [--out <dir>] [--publish]
 *   without --publish: builds the three tarballs into <dir> (default .github-packages) and stops.
 *   with --publish: also runs `npm publish <tarball> --registry https://npm.pkg.github.com`, in the
 *   order core, cli, server, with the token the environment holds as NODE_AUTH_TOKEN.
 *
 * Build first (`npm run build`). Run it at the release tag.
 */

import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const OLD_SCOPE = "@wasit-dev/";
const NEW_SCOPE = "@wasit-labs/";
const REGISTRY = "https://npm.pkg.github.com";
const PACKAGES = ["core", "cli", "server"];

const args = process.argv.slice(2);
const publish = args.includes("--publish");
const outIndex = args.indexOf("--out");
const outDir = path.resolve(outIndex === -1 ? ".github-packages" : (args[outIndex + 1] ?? ""));

function run(command, commandArgs, options = {}) {
  return execFileSync(command, commandArgs, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"], ...options });
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

/** A specifier is a whole quoted string: "@wasit-dev/core" or "@wasit-dev/core/sub/path". */
const SPECIFIER = new RegExp(`(["'])${OLD_SCOPE}(core|cli|server)((?:/[^"'\\s]*)?)\\1`, "g");

function rewriteCode(text) {
  return text.replace(SPECIFIER, (_all, quote, name, rest) => `${quote}${NEW_SCOPE}${name}${rest}${quote}`);
}

function rewriteManifest(manifest) {
  const swap = (key) => (key.startsWith(OLD_SCOPE) ? NEW_SCOPE + key.slice(OLD_SCOPE.length) : key);
  const out = { ...manifest, name: swap(manifest.name) };
  for (const field of ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"]) {
    if (manifest[field] !== undefined) {
      out[field] = Object.fromEntries(Object.entries(manifest[field]).map(([key, value]) => [swap(key), value]));
    }
  }
  return out;
}

mkdirSync(outDir, { recursive: true });
const work = mkdtempSync(path.join(os.tmpdir(), "wasit-ghpkg-"));
const tarballs = [];

try {
  for (const name of PACKAGES) {
    const packed = run("npm", ["pack", "-w", `packages/${name}`, "--pack-destination", work, "--json"]);
    // With -w, npm prints an object keyed by the package name; without, an array.
    const parsed = JSON.parse(packed);
    const file = (Array.isArray(parsed) ? parsed[0] : Object.values(parsed)[0]).filename;
    const source = path.join(work, file);
    const extract = path.join(work, `x-${name}`);
    mkdirSync(extract);
    run("tar", ["-xzf", source, "-C", extract]);
    const root = path.join(extract, "package");

    const manifestPath = path.join(root, "package.json");
    const manifest = rewriteManifest(JSON.parse(readFileSync(manifestPath, "utf8")));
    writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

    let changed = 0;
    for (const file of walk(root)) {
      if (!/\.(js|mjs|cjs|ts|mts|cts)$/.test(file)) continue;
      const before = readFileSync(file, "utf8");
      const after = rewriteCode(before);
      if (after !== before) {
        writeFileSync(file, after);
        changed += 1;
      }
    }

    // A specifier that still names the old scope would resolve to the npm copy, or to nothing.
    const left = walk(root).filter((file) => /\.(js|mjs|cjs|ts|mts|cts|json)$/.test(file) && new RegExp(`(["'])${OLD_SCOPE}(core|cli|server)\\b[^"']*\\1`).test(readFileSync(file, "utf8")));
    if (left.length > 0) throw new Error(`${name}: still names ${OLD_SCOPE} as a specifier in ${left.map((f) => path.relative(root, f)).join(", ")}`);

    const target = path.join(outDir, `wasit-labs-${name}-${manifest.version}.tgz`);
    run("tar", ["-czf", target, "-C", extract, "package"]);
    tarballs.push({ name: manifest.name, version: manifest.version, target });
    console.log(`${manifest.name}@${manifest.version}: ${changed} file(s) rewritten -> ${path.relative(process.cwd(), target)}`);
  }

  if (!publish) {
    console.log("Packed only. Add --publish to upload to " + REGISTRY + ".");
  } else {
    for (const item of tarballs) {
      console.log(`Publishing ${item.name}@${item.version} to ${REGISTRY}`);
      run("npm", ["publish", item.target, "--registry", REGISTRY], { stdio: "inherit" });
    }
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
