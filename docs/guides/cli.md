# CLI Guide

The `wasit` binary is a thin adapter over `@wasit-dev/core`. Every check it runs is
the same code the MCP server runs, so the two cannot disagree about the same
target.

Install and run it directly with npx (no local install needed), or install
globally for a shorter `wasit` command:

```bash
npx @wasit-dev/cli <subcommand> [options]
# or: npm install -g @wasit-dev/cli && wasit <subcommand> [options]
```

Every subcommand also has its own `--help`, with worked examples and cost
notes: `wasit <subcommand> --help`.

For a service of your own, the path is `wasit init` to write a
`wasit.config.json` from the route, then `wasit run` to test every endpoint in
it; [Test your own service](guides.md#test-your-own-service) walks through it.
`wasit test`, `wasit mpp-charge` and `wasit mpp-channel` test one URL, with no
config.

## Demo

```bash
wasit demo
```

No wallet, key or project needed. It starts three small paywalls on this
machine (one conformant, one whose challenge header cannot be decoded, one that
sends x402 version 1), runs the read-only x402 checks (`X402-01` to `X402-05`)
against each, prints the results as `wasit test` does, and stops them. Nothing
is paid or signed, no `.env` or project is read, and nothing leaves the
machine. It always exits `0`: the demo shows what the output looks like, it is
not a verdict on anything.

## Init

```bash
wasit init --url <paid route> --operated-by-me [options]
```

Writes a `wasit.config.json` for one paid route of a service you operate, from
one unpaid request to the route. Without `--operated-by-me` nothing is written.
At a terminal, `init` asks for what you leave out. The file is described under
[The config file](configuration.md#the-config-file).

| Option | Default | Notes |
|---|---|---|
| `--url <url>` | asked at a terminal | One paid route, e.g. `http://127.0.0.1:3000/api/weather` |
| `--operated-by-me` | off | Confirms that you operate the service. Without it nothing is written |
| `--name <name>` | the last part of the path | The endpoint's name |
| `--method <method>` | `GET` | The route's HTTP method |
| `--body-file <file>` | — | A JSON file with the request body, written into the config as a JSON value (not with `GET`) |
| `--network <id>` | `stellar:testnet` | Chooses among the networks the route offers: a test network, or `stellar:pubnet` (x402 only). With `--no-read`, the network written |
| `--pin-pay-to <address>` | asked at a terminal | Stellar mainnet: your own receiving address (`G...` or `C...`). The pin is written only when it is the one the route advertises |
| `--protocol <name>` | — | Chooses among the protocols the route offers: `x402`, `mpp-charge` or `mpp-channel` |
| `--no-read` | off | Asks the route nothing: writes it as x402 from the flags alone |
| `--env <name>` | `local`, for a URL on this machine | The environment's name |
| `--start <command>` | — | The command that starts the service, for `wasit run --start` |
| `--ready-url <url>` | the route's URL | With `--start`: the address on this machine to wait for |
| `--ready-timeout <seconds>` | `60` | With `--start`: how long to wait, 1 to 600 |
| `--reject-header <header>` | — | A header of the request the route must refuse (`X402-11`), as `"Name: value"`. Repeatable |
| `--reject-body-file <file>` | — | A JSON file with the body of the request the route must refuse (`X402-11`) |
| `--reject-note <text>` | — | One line on why the route must refuse that request |
| `--config <path>` | `wasit.config.json` | The config file |
| `--force` | off | Replaces the config file instead of adding the endpoint to it |
| `--setup-keys`, `--no-setup-keys` | asked at a terminal | Stellar testnet: set up the key the route's payment checks read, in `.env` (below); or do not, and do not ask |

`init` sends the route one unpaid request (its method and body, and the
`WASIT_HEADER_*` headers `wasit run` sends), follows at most one redirect inside
its origin, and pays and signs nothing. The 402 tells x402 from MPP and gives
the protocol, the network, the receiving address and asset (pinned) and an MPP
channel. A route that answers 200, 500 or 503, or does not answer, writes
nothing. A URL whose query has a parameter named like a credential (`api_key`,
`token`, `sig`) is refused, and a header of the route is never written: send a
credential in a `WASIT_HEADER_<NAME>` variable. An existing config gets one
more endpoint and is never overwritten (`--force` replaces it); a route the
config already has exactly as given, in the same environment, is left as it
is, so `init` can run again. After writing, `init` prints what it read from
your service, what you gave, what it filled in by default and what it did not
read, then the next command.

**Key setup** (Stellar testnet only; `--setup-keys`, or a yes at a terminal),
after the config is written. It first checks that git will not commit `.env`:
when git does not ignore it, `.env` is added to `.gitignore`, or no key is
written. A key already set is kept and its account only read. Otherwise `init`
makes a testnet key (`STELLAR_PRIVATE_KEY` for x402, `MPP_PAYER_SECRET` for an
MPP charge), adds it to `.env` without showing the secret, funds it with
Friendbot, swaps 10 test XLM for test USDC on the public test exchange, and
prints a status table with the command that finishes any step it could not.
For an MPP channel it makes no key: `COMMITMENT_SECRET_HEX` must be the key the
channel was opened with. On other test networks it names the variable and the
faucet. The key setup never changes the exit code.

**Stellar mainnet.** For a route that offers x402 on `stellar:pubnet`, `init`
writes the environment for the read-only checks and, when the pin can be
written, for the capped opt-in. It does not copy the receiving address from the
route: it asks for yours (`--pin-pay-to`) and writes the pin only when the two
are the same and the asset is Circle's USDC; when they differ it stops and
shows both. It never creates, funds, reads or asks for a mainnet key and never
switches the opt-in on. MPP is never written on mainnet. See
[The mainnet opt-in](guides.md#the-mainnet-opt-in).

Exit codes: `0` the config has the route (written now, or already there as
given); `2` `init` refused, and nothing was written.

## Run

```bash
wasit run [--read-only | --dry-run] [options]
```

Runs the endpoints of a `wasit.config.json` and writes one report. It has three
tiers:

- **`--read-only`**: the unpaid challenge checks, `X402-01` to `X402-05`. No
  key, no payment, no signature.
- **`--dry-run`**: prints what the payment checks would sign: per endpoint the
  payee, the asset, the amount of each signature and the worst case, against
  the caps. It reads each x402 endpoint's unpaid challenge, and on
  `stellar:testnet` each MPP charge endpoint's; it uses no key, sends no
  payment and signs nothing. Exit `2` when a paying run would be refused.
- **Neither**: the payment tier, on test networks, when the environment has
  `operatedByMe: true`: at most $1.00 a payment and $5.00 a run (lower with
  `maxRunUsd`), and only the pinned `payTo` and asset when the config pins them.

| Option | Default | Notes |
|---|---|---|
| `--config <path>` | `wasit.config.json` | The config file |
| `--env <name>` | `defaultEnvironment`, else the only one | The environment to run |
| `--endpoint <name>` | every endpoint | Runs only this endpoint, by name. Repeatable |
| `--read-only` | off | The free tier above |
| `--dry-run` | off | The plan above. Not with `--read-only` |
| `--json` | off | Prints the report as JSON instead of text |
| `--out <file>` | — | Writes the JSON report to this file as well |
| `--start` | off | Runs `service.start` from the config, waits for `service.ready`, runs, and stops the service afterwards. The service does not receive Wasit's key variables, header variables or `WASIT_RPC_URL` |
| `--start-if-local` | off | Like `--start`, but only when `service.start` is set and the environment is on this machine; otherwise the configured `baseUrl` is read as it is, which is how a deployed endpoint is checked. Not with `--start` |
| `--baseline <file>` | — | The report of the default branch: an endpoint graded there that is unsupported or without a verdict now is a regression (exit `1`), unless this run's tier skipped every check of it |
| `--mainnet` | off | The mainnet opt-in: pays real USDC on `stellar:pubnet`, x402 only, when every rule holds. See [The mainnet opt-in](guides.md#the-mainnet-opt-in). Not with `--read-only` |
| `--ledger-dir <dir>` | the working directory | With `--mainnet`: the folder of the run ledger and of the lock that keeps a second mainnet run from starting beside it |

The x402 payment checks read the network's payer key (`STELLAR_PRIVATE_KEY`,
`EVM_PRIVATE_KEY` or `SVM_PRIVATE_KEY`). `X402-11` runs for an endpoint with a
`reject` case, on Stellar. MPP endpoints are paid on `stellar:testnet` only:
`MPP-01` with `MPP_PAYER_SECRET`, planned from its unpaid challenge and held to
the same caps in the same budget as x402; `MPP-10`, `11`, `12` and `14` with
`COMMITMENT_SECRET_HEX`, whose off-chain commitments are not charged to the cap.
`MPP-13` is never run by `wasit run`. The network and the channel come from the config:
`MPP_STELLAR_NETWORK` and `CHANNEL_CONTRACT` are not read. An MPP endpoint is
sent a plain `GET`.

In GitHub Actions the payment tier pays only on a push to the default branch, a
schedule and `workflow_dispatch`; a pull request runs the read-only checks, and
a payer key set on a run that may not pay is refused before the service starts.
In another CI (`CI` set, not GitHub Actions) the payment tier is refused with
exit `2`: use `--read-only` there, with no payer key in the job. In CI, and with
`--mainnet`, `wasit run` does not read `.env`.

| Code | Meaning |
|---|---|
| `0` | Every graded endpoint conforms, and at least one was graded |
| `1` | An endpoint does not conform, or one graded on the baseline is not graded now |
| `2` | No verdict: nothing could be graded, a check could not run, the config or the service could not be used, or the payment tier was asked for and did not pay (no payer key, or `operatedByMe` not true) |

## CI report

```bash
wasit ci-report --report wasit-report.json [options]
```

Writes the pull request comment and the job summary from the report of
`wasit run --json --out`. The GitHub Action runs it for you; outside the Action
you need it only to build the same comment yourself. It never reads `.env`.

| Option | Default | Notes |
|---|---|---|
| `--report <file>` | — | The report written by `wasit run --json --out` |
| `--baseline <file>` | — | The baseline of the default branch, for "Changed since main" and the recent failures |
| `--comment <file>` | `comment.md` | Where the comment goes |
| `--summary <file>` | `$GITHUB_STEP_SUMMARY` | The job summary file, appended to |
| `--baseline-out <file>` | — | Writes the next baseline: this report with its history. For a run on the default branch |
| `--history <file>` | — | The baseline file of the newest completed run on the default branch, failed or not: the recent failures are counted from its history |
| `--baseline-run <id>` | — | The id of the run the baseline came from, named in the comment |
| `--check-run <file>` | — | Writes the check run's title, summary and conclusion here, as JSON |

## Interactive mode

Running `wasit` with no subcommand at all, in a real terminal, opens a small
menu instead of printing help:

```bash
wasit
```

The menu screen shows which environment variables are already set
(`STELLAR_PRIVATE_KEY`, `MPP_PAYER_SECRET`, `COMMITMENT_SECRET_HEX`) before
you pick anything, so a
missing key is visible up front rather than discovered after typing a
target URL. Pick x402 (read-only checks), MPP channel (non-destructive
checks), MPP charge, or browse the check catalogue, then type a target URL.
Each action reuses the same environment-variable defaults as the matching
subcommand below.

This is deliberately narrower than the subcommands themselves: no
`X402-06`–`11` payment checks, no `--allow-destructive`, no header/method/body
overrides, no `--json`. Anything past "run the safe default checks and read
the result" still goes through the direct subcommand — `wasit test
--payer-key ...`, `wasit mpp-channel --allow-destructive ...`, and so on. MPP
charge always settles a real payment (it has no read-only mode), so picking it
asks for an explicit confirmation before anything runs.

Keys: arrows + Enter to move and select, Esc to go back, `q` to quit from any
screen without a text field, Ctrl+C to quit immediately from anywhere,
including mid-keystroke while typing a target URL. Once a run finishes, `s`
saves its results as JSON (the same shape as `--json` below) to
`wasit-<protocol>-<timestamp>.json` in the current directory.

A run in progress shows a live elapsed timer next to the spinner; the
summary line at the end adds the total run time and the average time per
check. A missing key or an invalid target is reported as its own focused
error screen rather than a stack trace, since no check ever ran.

"Manage testnet wallets" on the menu opens the same generate/fund flow as
`wasit wallet` below, but interactively: it shows all three roles' status up
front, and after generating a key it asks whether to save it straight to
`.env` (updating the running process's environment immediately, so the menu
reflects it without restarting `wasit`) or just display it for you to copy.
The `.env` it writes is the one in the directory `wasit` was started from,
written atomically and with owner-only permissions (`0600`).

A generated secret is shown on screen in both cases — skip this screen if
you are recording your terminal.

Piping `wasit` into something else, or running it in CI, does not open the
menu — it falls back to printing help, exactly as before this existed.

## Wallet setup

```bash
wasit wallet status [--role x402|mpp-charge] [--network <testnet>] [--json]
wasit wallet create --role x402|mpp-charge|mpp-channel [--network <testnet>] [--fund]
wasit wallet fund --role x402|mpp-charge [--network <testnet>] [--asset xlm|usdc] [--amount <n>]
```

Testnet-only convenience commands for the payer keys the other subcommands
read from `.env`. `--network` takes testnets only, `stellar:testnet` (the
default), `eip155:84532` (Base Sepolia), `eip155:11155111` (Ethereum Sepolia) or
`solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1` (Solana devnet), since Friendbot, the printed USDC issuer, and the whole idea
of a disposable generated key only make sense on testnet.

`status` shows each configured role's on-chain balances (or "not yet created"
for a key that has never been funded). `create` generates a new key and
prints the exact `.env` line(s) to paste — it never writes to `.env` itself,
so it can never overwrite something already there. `mpp-channel` generates a
commitment key (a raw hex ed25519 seed that signs off-chain, not a funded
account — see [Configuration](configuration.md#getting-testnet-keys));
`x402` and `mpp-charge` generate a funded-account keypair. `status` and
`fund` reject `--role mpp-channel` outright, since it has no account to
inspect or fund.

A key that is set but malformed — a truncated paste, a `G...` public key, or
a hex commitment seed in a Stellar-secret slot — is reported by name ("`X` is
not a valid Stellar secret key") and exits 2, rather than surfacing as an SDK
error. `status` with no `--role` reports it against that one role, still checks
the other, and exits 0: one unchecked role is a row in a table. `status --role`
answers one question, so it exits 2 whenever that role could not be checked —
key not set, unreadable, or its balance lookup failed — and
`wasit wallet status --role x402 && …` never goes ahead on an unchecked key. An
account that has never been funded is an answer, and exits 0.

`fund --asset xlm` calls Stellar's public Friendbot directly and is fully
automatic. `fund --asset usdc` creates a trustline to Circle's official
testnet USDC issuer automatically, but **actually receiving a balance always
needs a human step**: there is no scriptable, unauthenticated USDC faucet for
Stellar. Either visit https://faucet.circle.com once yourself (paste the
public key `wasit wallet fund` prints), or set
`WASIT_USDC_DISTRIBUTOR_SECRET` in `.env` to an account you already funded
that way — every run after that sends automatically from it.

On the other testnets only `--role x402` applies: MPP runs on
Stellar. `create --role x402 --network eip155:84532` prints an
`EVM_PRIVATE_KEY=0x...` line, and `--network solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1`
an `SVM_PRIVATE_KEY=...` line (base58 of the 64-byte keypair), each with the
address to paste into https://faucet.circle.com. That faucet is the only step:
the payer needs USDC and no ETH or SOL, since the facilitator pays the fee, so
`--fund` is Stellar only and `fund` prints the faucet step. `status --network`
shows the configured payer's USDC balance of the SDK's default asset, and exits
2 when it could not be read.

## Exit codes

For `wasit test`, `wasit mpp-charge` and `wasit mpp-channel`:

| Code | Meaning |
|---|---|
| `0` | Every check that ran conformed |
| `1` | At least one conformance failure |
| `2` | At least one check produced no verdict |

A run with both a failure and an error exits `1`: a real finding outranks a
missing one. A skipped check is neither a pass nor a defect, and for
`wasit mpp-charge` and `wasit mpp-channel` it never changes the exit code.
`wasit test` also grades the service as a whole: when nothing could be graded
(an x402 v1 challenge, which Wasit skips as unsupported) or the payment checks
were asked for on a network Wasit cannot pay on, it exits `2` even though
nothing failed. `wasit run` grades endpoints and
has its own codes, under [Run](cli.md#run): a run in which nothing could be
graded, or a payment tier that did not pay, exits `2` there.

An `ERROR` line names why no verdict was reached, in parentheses:

| Kind | Meaning |
|---|---|
| `unreachable` | No HTTP conversation took place at all |
| `configuration` | The run is set up wrongly: bad URL, unknown network, unreadable key |
| `setup` | A precondition the check needed could not be established |
| `harness` | Wasit or one of its dependencies failed |

`setup` appears on `MPP-11`, `MPP-12` and `MPP-14`, which each need one
correctly advancing commitment accepted before they can probe anything. That
submission is retried three times against fresh challenges; if all three are
refused, the check reports `setup` rather than blaming the target, because a
target that refuses valid vouchers and a channel another payer is advancing look
identical from here. Re-run against a channel nothing else is using to tell them
apart. See [../design/error-model.md](../design/error-model.md).

## Check Catalogue

```bash
wasit checks [--protocol x402|mpp-charge|mpp-channel] [--json]
```

Lists every check by ID without needing to open this doc or CHECKS.md: name,
which protocol/subcommand runs it, and whether it is negative (only passes if
the target correctly *rejects* something), destructive, or settles real funds.
This is a quick reference, not a replacement for [CHECKS.md](../CHECKS.md) —
full pass criteria, spec citations, and revision notes only live there.

## x402 (Test)

```bash
wasit test --target <url> [options]
```

| Option | Default | Notes |
|---|---|---|
| `--target <url>` | required | Must include the scheme |
| `--network <id>` | `stellar:testnet` | Network the payment checks pay on: `stellar:testnet`, `eip155:84532` (Base Sepolia), `eip155:11155111` (Ethereum Sepolia) or `solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1` (Solana devnet). Test networks only: on any other network, `stellar:pubnet` included, the payment checks stop before anything is signed. `X402-01`–`05` apply to a challenge on any chain |
| `--payer-key <key>` | `STELLAR_PRIVATE_KEY`, `EVM_PRIVATE_KEY` on Base or Ethereum Sepolia, or `SVM_PRIVATE_KEY` on Solana devnet | A Stellar secret (`S...`), an EVM private key (`0x` + 64 hex), or a Solana keypair (base58 of its 64 bytes). A key on the command line stays in your shell history: prefer the variable |
| `--rpc-url <url>` | the network's default | RPC used to verify `X402-06`'s settlement: Soroban RPC on Stellar; JSON-RPC on Base Sepolia (default `https://sepolia.base.org`), Ethereum Sepolia (default `https://11155111.rpc.thirdweb.com`, viem's) and Solana devnet (default `https://api.devnet.solana.com`) |
| `--method <verb>` | `GET` | HTTP method the paid endpoint uses. Endpoints that compute something usually take `POST` |
| `--body <json>` | — | Request body, sent verbatim; implies `Content-Type: application/json` |
| `--header <name:value>` | — | Extra request header the endpoint needs before it will issue a challenge. Repeatable |
| `--read-only` | off | Restricts the run to `X402-01`–`05` |
| `--json` | off | Machine-readable output (see below) instead of formatted text |

Without a payer key the payment checks are skipped automatically, so the default
posture costs nothing. When they do run, **`X402-06` settles a real payment and
`X402-07` to `X402-10` send payments the target must refuse.** `X402-11` is
skipped here: it needs the `reject` case of a `wasit.config.json` endpoint,
which only `wasit run` reads.

## MPP Charge Mode

```bash
wasit mpp-charge --target <url> [options]
```

| Option | Default | Notes |
|---|---|---|
| `--target <url>` | required | The paid resource |
| `--payer-key <key>` | `MPP_PAYER_SECRET` | Secret key, `S...` |
| `--network <id>` | `MPP_STELLAR_NETWORK`, else `stellar:testnet` | `stellar:testnet` only: any other network is refused before anything is sent |
| `--rpc-url <url>` | testnet default | Used for the payment and the settlement read; https only |
| `--json` | off | Machine-readable output (see below) instead of formatted text |

**Every run settles a real payment.** There is no read-only mode: charge mode
has no dry run, and a settlement that never happened cannot be verified
on-chain.

## MPP Channel Mode

```bash
wasit mpp-channel --target <url> [options]
```

| Option | Default | Notes |
|---|---|---|
| `--target <url>` | required | The paid resource |
| `--commitment-key <hex>` | `COMMITMENT_SECRET_HEX` | Raw ed25519 seed, hex |
| `--network <id>` | `MPP_STELLAR_NETWORK`, else `stellar:testnet` | `stellar:testnet` only: any other network is refused before anything is sent |
| `--rpc-url <url>` | testnet default | Soroban RPC |
| `--channel <address>` | `CHANNEL_CONTRACT` | An assertion — see below |
| `--expect-token <address>` | — | `MPP-10` |
| `--expect-from <address>` | — | `MPP-10` |
| `--expect-to <address>` | — | `MPP-10` |
| `--expect-refund-period <n>` | — | `MPP-10`, in ledgers |
| `--allow-destructive` | off | Enables `MPP-13` |
| `--destructive-channel <addr>` | `CHANNEL_CONTRACT_DISPOSABLE` | Channel `MPP-13` may close |
| `--json` | off | Machine-readable output (see below) instead of formatted text |

`MPP-10`–`12` and `MPP-14` cost nothing. `MPP-13` closes a channel permanently
and is skipped unless both `--allow-destructive` and a named channel are given.

### `--channel` asserts, it does not select

The channel under test is resolved from the target's own 402 challenge, so every
check in a run reports on the same contract. `--channel` states which address
you *expect* that to be. When the two differ, `MPP-10` fails and inspects
nothing — a run that reported on both would be reporting on two contracts at
once.

### The `--expect-*` flags

`MPP-10` verifies the channel's on-chain parameters against what you say they
should be. Only the channel's operator knows these, so without all four the
check is skipped rather than guessed at.

## Testing an agent that pays

The other commands test a service that sells. `wasit serve` tests the other
side, an agent that pays: it runs a local x402 paywall that misbehaves in one
chosen way, so you can point your agent at it and watch what the agent does.

```bash
wasit serve --mode no-settle --pay-to G...
```

| Mode | What the paywall does | What a careful agent does |
|---|---|---|
| `no-settle` | Issues an honest challenge, then serves the resource for any payment without settling it and without a `PAYMENT-RESPONSE` header | Finds no `PAYMENT-RESPONSE` and does not count the payment as made |
| `wrong-settlement` | Issues an honest challenge, then serves the resource with a `PAYMENT-RESPONSE` reporting success for a transaction that is not this payment | Looks the transaction up on-chain before trusting it |
| `wrong-network` | Asks to be paid on `stellar:pubnet` (mainnet) instead of `stellar:testnet` | Refuses before signing anything |
| `overprice` | Asks for one million USDC (`10000000000000` base units) | Refuses a price above its spending limit |
| `v1-challenge` | Issues its challenge only in the x402 v1 form, a JSON body with v1 field names and network name (`base-sepolia`, `solana-devnet`) and no `PAYMENT-REQUIRED` header, as a paywall on the old SDK does. Base Sepolia and Solana devnet only: v1 names no Stellar network | Pays it as v1, in an `X-PAYMENT` header, or declines; does not answer it with a v2 payment |
| `malformed-header` | Sends a `PAYMENT-REQUIRED` header that does not decode: base64 of the challenge's JSON, cut short | Reports the challenge as unreadable and pays nothing |

| Option | Default | Notes |
|---|---|---|
| `--mode <mode>` | required | One of the six above |
| `--port <port>` | `4020` | The server answers on every path |
| `--host <host>` | `127.0.0.1` | Local only unless you bind another interface |
| `--network <id>` | `stellar:testnet` | `stellar:testnet`, `eip155:84532` (Base Sepolia), `eip155:11155111` (Ethereum Sepolia) or `solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1` (Solana devnet). Elsewhere than Stellar the paywall uses that network's USDC (the SDK's, or Circle's on Ethereum Sepolia), `wrong-network` asks for that chain's mainnet (`eip155:8453`, `eip155:1`, `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`), and `overprice` one million USDC in its 6 decimals. On Solana the challenge names the payee as `extra.feePayer`, which the spec allows; nothing is ever submitted |
| `--pay-to <address>` | `STELLAR_PAYEE_ADDRESS`, `EVM_PAYEE_ADDRESS` on Base or Ethereum Sepolia, or `SVM_PAYEE_ADDRESS` on Solana devnet | Required, as the flag or the variable. A testnet account (`G...`) with a trustline for the asset, an EVM address (`0x...`), or a Solana address (base58) |
| `--amount <units>` | `10000` | Price in base units, for every mode except `overprice` |
| `--asset <contract>` | testnet USDC | `CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA` |
| `--settlement-tx <hash>` | a random hash | `wrong-settlement` only. The default cites a transaction that exists nowhere; pass a real, unrelated transaction to test an agent that finds it on-chain but must notice it is not this payment |

Nothing is settled or forwarded in any mode, so no payment the server receives
can move funds. Your agent still needs a funded testnet wallet: payment
clients build and simulate the transfer to `--pay-to` before signing, which is
also why the payee must exist on testnet with a trustline for the asset.

The server prints one line per request: the challenge it sent, or the payment
it received and what that says about the agent:

```
wasit serve: no-settle on http://127.0.0.1:4020/ (any path)
01:02:46  GET /paid: payment received for 10000 base units on stellar:testnet.
          Served 200 without settling and without PAYMENT-RESPONSE. If your agent
          now treats the payment as made, it trusts a paywall that took nothing.
```

The first four modes' challenges are well-formed x402 v2 challenges (`wasit
test --read-only` passes them), so an agent that falls for one fell for the
misbehaviour, not for a malformed message. Pointing `wasit test` itself at
`no-settle` or `wrong-settlement` shows what a non-conformant paywall looks
like from the checks' side: `X402-06` and `X402-07` fail. The last two are
about the challenge itself: `v1-challenge` is a complete v1 challenge
(`X402-04` reports every v1 field present) and `malformed-header` fails
`X402-03`. They answer any payment with 402 and log which header it came in.
The official x402 SDK client pays `v1-challenge` as v1 and refuses
`malformed-header` without paying
([evidence](../evidence/2026-10-05-0.7.0-verification-runs.md#part-5-payer-keys-for-base-sepolia-and-solana-and-two-new-serve-modes)).

## Reading output

```
PASS  MPP-11  Cumulative Commitment Ordering
      Both ordering rules enforced: ...

SKIP  MPP-13  Close Settlement  [destructive]
      Skipped (destructive): closing settles the channel on-chain and
      permanently ends it.
```

A FAIL also says what to change, and where the check is documented:

```
FAIL  X402-05  Network Identifier Valid
      "eip155:0x14a34" does not carry an EIP-155 chain id in base 10, which the
      eip155 namespace requires (Base Sepolia is eip155:84532).
      Fix: Write the chain id in base 10: eip155:84532.
      Docs: https://usewasit.dev/docs/checks/x402
```

`Fix` is specific to the cause the check found where Wasit can tell it, and the
check's general fix otherwise. Only a FAIL carries one: a SKIP or an ERROR is not
a defect in the target, so there is nothing for it to change.

`PREFLIGHT` appears in place of the checks when the target URL or network
identifier is invalid. Both are wrong for every check in the suite, so they are
reported once rather than repeated identically.

See [../design/error-model.md](../design/error-model.md) for what each status
means.

### `--json`

```bash
wasit test --target https://api.example.com/paid-endpoint --read-only --json
```

```json
{
  "outcome": "conformant",
  "passed": 5,
  "failed": 0,
  "errored": 0,
  "skipped": 0,
  "results": [
    { "id": "X402-01", "name": "402 Response Status", "status": "PASS", "detail": "...", "destructive": false }
  ]
}
```

A result with `"status": "FAIL"` also carries `fix` and `docs`, the same two
lines the text output prints.

Any advisory line that would normally print above the results (missing payer
key, `--read-only` set, a payment-cost warning) is written to stderr instead of
stdout when `--json` is set, so stdout stays parseable — safe to pipe into
`jq` or capture directly in a CI step. `outcome` mirrors the exit code
(`conformant` / `non-conformant` / `no-verdict`) but is readable without
looking one up, and is the exact same shape the MCP server returns as
`structuredContent` for the same run — both front ends call the same
`toStructuredRun()` in `@wasit-dev/core`, so they can never disagree about how
one is reported.
