# Job 06 — Release and final report

Status: ✅ **DONE** — `0.8.0` released on 2026-12-06; video recorded on 2026-12-11; final report written on 2026-12-27 · Deliverable: **Overall** · Week: **4** (the pre-release is at the end of week 2, job 02) · Depends on: all

## Goal

The release on GitHub (and on npm for any package that changes), with green CI and
the test counts, a short video of the Action on a pull request, and a final report
of what was built and delivered, with the evidence link for each deliverable. The
opt-in is offered to builders only if the week 3 validation passed, from the commit
on `main` that passed it, until the release.

## Acceptance criteria

- [x] The pre-release tag exists (end of week 2) and the release is published: `0.8.0-beta.1` (2026-11-20) and the final [`0.8.0`](https://github.com/wasit-labs/wasit/releases/tag/v0.8.0) (2026-12-06).
- [x] CI is green and the test counts are stated: [the run on the merge of pull request 79](https://github.com/wasit-labs/wasit/actions/runs/47618484208), core 1270, command line 503, server 63, Action 210, none failing.
- [x] A short video of the Action on a pull request ([video](https://youtu.be/_T9Zpc_ZPMM), 2026-12-11).
- [x] The final report links the evidence for each deliverable (`07-evidence-submission.md`).

## Result

**Pre-releases (2026-11-20, 2026-11-28 and 2026-11-30).** `0.8.0-beta.1`, `0.8.0-beta.2` and `0.8.0-beta.3` are on GitHub and on npm under the `beta` tag; `latest` stays at 0.7.0 until the final release. For `0.8.0-beta.3`: [the release](https://github.com/wasit-dev/Wasit/releases/tag/v0.8.0-beta.3), [CI on `main`](https://github.com/wasit-dev/Wasit/actions/runs/46312832298) green, offline tests command line 489, core 1264, server 63, Action 210, every suite with payments conformant on the release build, and the example project's Action running on it on `main` ([run](https://github.com/dzakwannajmi/x402-example-paywall/actions/runs/46315876338), 3 graded). The details are in [the evidence table](07-evidence-submission.md).

**Final release (2026-12-06).** [Pull request 79](https://github.com/wasit-labs/wasit/pull/79) was merged after green CI; the maintainer published `@wasit-dev/core`, `cli` and `server` 0.8.0 to npm (`latest` moved from 0.7.0 to 0.8.0; `beta` stays at `0.8.0-beta.3`); the tag `v0.8.0` and a stable [GitHub release](https://github.com/wasit-labs/wasit/releases/tag/v0.8.0) carry the two CycloneDX SBOM files (`wasit-0.8.0-npm.cdx.json`, `wasit-0.8.0-action.cdx.json`). The mainnet opt-in is released without a Beta label.

The final report was written on 2026-12-27, in English and Indonesian.
