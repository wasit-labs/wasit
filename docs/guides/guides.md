# Guides

Task-sized guides for the things a builder does with Wasit: point it at a service
you run, give it a payer key, decide whether a pass is enough, and test the other
side of a payment, an agent that pays. Each guide says what to run, what you
should see, and where the full reference is. The reference stays the source of
truth: [CLI Guide](cli.md), [Configuration](configuration.md) and
[SECURITY.md](../../SECURITY.md).

These guides describe 0.8.0 (`wasit init`, `wasit run`, the mainnet opt-in).

## Test your own service

Wasit tests services their operator runs. Nothing is sent and nothing is written
unless you say the service is yours.

1. Start your service, with one paid route that answers `402` to an unpaid request.
2. Let Wasit write the config from that route:

   ```bash
   wasit init --url http://127.0.0.1:3000/api/weather --operated-by-me --start "npm start"
   ```

   `--start` is optional: it is the command that starts your service, written
   into the config so that `wasit run --start` can start it, wait for the
   route, and stop it afterwards. `init` sends the route one unpaid request
   (the method and body you give), follows at most one redirect inside the
   route's origin, and pays and signs nothing. The 402 it gets back tells x402 from MPP and fills in the protocol,
   the network, and the receiving address and asset, pinned. A route that
   answers 200, 500 or 503, or does not answer, writes nothing. For a route that
   takes a method or a body, add `--method POST --body-file body.json`
   (a body comes from a file, so the same command works in bash, PowerShell and
   cmd.exe). At a terminal, `wasit init` with no flags asks for what is missing.
3. Read what it printed: what it read from your service, what you gave, what it
   filled in by default, and what it did not read. Then run the next command it
   names: `wasit run --read-only` for x402, `wasit run --dry-run` for MPP.
4. Run the free checks:

   ```bash
   wasit run --read-only --start
   ```

   For an x402 route this runs `X402-01` to `X402-05`: no key, no payment.
   `--start` needs the `--start` command of step 2; without one, start the
   service yourself and run `wasit run --read-only`.
5. To exercise the payment, give the run a testnet payer (next guide) and run
   `wasit run --start` without `--read-only`. That is the payment tier: it pays
   on test networks only, when the environment has `operatedByMe: true`, at most
   $1.00 a payment and $5.00 a run (lower with `maxRunUsd` in the config), and
   only to the `payTo` and asset the config pins (`init` writes the pin).
   `wasit run --dry-run` first shows what it would sign: it reads each
   endpoint's unpaid challenge, sends no payment and signs nothing.
   Without a payer key the payment tier signs nothing and exits `2`, so a
   missing key never reads as a green run.

Things worth knowing before you commit the config:

- `wasit.config.json` is committed, so it never holds a secret. The loader
  refuses one, and `init` writes no header of the route. Send a credential in a
  `WASIT_HEADER_<NAME>` variable.
- An existing config is added to, never overwritten silently (`--force`
  replaces it). Running `init` again on the same route changes nothing.
- A route that can be bought once answers 409 after the first payment. The
  checks that need a new challenge are then reported as "resource consumed", not
  as an error.
- To test that your service refuses a request without taking the money, add a
  `reject` case to the endpoint (`init` writes one from `--reject-header`,
  `--reject-body-file` and `--reject-note`). On Stellar the payment tier then
  also runs `X402-11`.

In CI, a pull request runs the read-only checks only; the payment tier runs on a
push to the default branch, a schedule and a run started by hand, with the payer
key in your own GitHub secrets.

## The payer secret

A payment check signs with a key you supply. Wasit reads it from the
environment, never from a file you commit.

- **Where it goes.** An environment variable: `STELLAR_PRIVATE_KEY` for x402 on
  Stellar, `EVM_PRIVATE_KEY` on Base Sepolia and Ethereum Sepolia,
  `SVM_PRIVATE_KEY` on Solana devnet, `MPP_PAYER_SECRET` for an MPP charge, and
  `COMMITMENT_SECRET_HEX` for an MPP channel (the key the channel was opened
  with). The CLI also loads a `.env` file from the folder it runs in, except
  `wasit run` in CI (`CI` or `GITHUB_ACTIONS` set) and with `--mainnet`. Keep
  `.env` out of git: the key setup of `wasit init` checks that for you.
- **Where it never goes.** Not in `wasit.config.json` (the loader refuses a
  secret there), not in an MCP tool argument, not in a log: check output reports
  public keys and transaction hashes only. Avoid `--payer-key` on the older
  commands; a key on a command line stays in your shell history and is visible
  in the process list.
- **Get a testnet key.** The quickest way is the key setup of `wasit init`
  (`--setup-keys`, or a yes at a terminal), for a route on Stellar testnet. It
  first checks that git will not commit `.env`, writes the key to `.env` without
  showing it, funds the account with Friendbot, adds the USDC trustline, and
  swaps 10 test XLM for test USDC. What it could not finish is in its status
  table with the command that finishes it. Or use `wasit wallet create --role
  x402 --fund`, which prints the line to paste and never writes `.env` itself.
  Receiving test USDC on Stellar may need one human step at
  [faucet.circle.com](https://faucet.circle.com).
- **Use a dedicated account** with only as much balance as the run needs. Do not
  reuse a key that has any other purpose.
- **In GitHub Actions**, keep the key in your own repository or environment
  secret. A pull request runs the read-only checks only, so it does not use it.
- **A variable set to nothing in your shell** hides the `.env` value from
  `wasit run`. `init` says so and writes no key in that case.

Without a payer key, `wasit test` and the MCP tool `wasit_x402_test` skip the
payment checks and grade the free ones. `wasit run` without `--read-only` is asked to pay, so
a missing key ends it with exit `2` (no verdict) rather than a green run: use
`--read-only` for the free tier.

## The mainnet opt-in

Mainnet is off by default. The payment checks refuse every network that is not a
test network, before a key is read. The one exception is the opt-in, which
pays x402 on `stellar:pubnet` in USDC only. MPP never pays on mainnet.

It is a switch you set for one run, never a config value and never an MCP tool
argument:

| Front end | Switch |
|---|---|
| CLI | `wasit run --mainnet` |
| GitHub Action | `mainnet: true`, honoured only on `workflow_dispatch`, `tier: payment`, the default branch, a GitHub-hosted runner and a deployed service |
| MCP server | `WASIT_MAINNET_OPT_IN=1`, `WASIT_MAINNET_CONFIG` and `WASIT_MAINNET_ENVIRONMENT` at start-up |

What a run needs, all of it:

- a `stellar:pubnet` environment with `operatedByMe: true`, pinned to mainnet
  USDC, with a payee that is not the payer. `wasit init` writes this for a route
  whose 402 offers x402 on `stellar:pubnet`, but asks for your own receiving
  address (`--pin-pay-to`) instead of copying it from the challenge. It never
  creates, funds or asks for a mainnet key and never switches the opt-in on;
- an https RPC that serves mainnet (mainnet has no default RPC);
- the key in `WASIT_MAINNET_PAYER_SECRET`, exported in the shell and in no other
  key variable. `wasit run --mainnet` does not read `.env`;
- a payer that holds at most $10.00 in USDC, and at least what the run needs;
- no other mainnet run holding the lock in the same ledger folder.

What it does: it prints `MAINNET RUN` first, adds up the most the run could
spend and refuses to start above $5.00 (or the lower `maxRunUsd` of the config),
signs at most $1.00 a payment, writes every signature to a run ledger before the
key signs, and stops the whole run at the first refusal. At the end it waits
until every authorization it signed has expired (up to about five minutes), then
compares the payer's balances with the ledger. Over MCP the same cap is the
budget of the whole server process, until a person restarts it. `wasit run --dry-run` on `stellar:pubnet`
prints the plan and reads no key. `wasit run --help` states every rule.

What the caps do not do: they bound what Wasit signs, not what a person or
program holding the key can do. The bound there is the account's balance. So:

- use a dedicated account that holds only what you accept to spend;
- in GitHub Actions, keep the key as the secret of an environment limited to the
  default branch, with a required reviewer where your plan offers it;
- over MCP, start the server from a shell that already holds the variable and
  never write the key into an MCP config file. An agent that can read the key is
  outside every limit of Wasit.

### Where each tier runs in GitHub Actions

The Action runs different checks depending on what started the workflow. The rule is
the same for every network, test networks included:

| Started by | What runs | Who can start it |
|---|---|---|
| A pull request | Only the free, read-only checks (`X402-01` to `X402-05`) and the report comment. No payment, no key, on testnet too | Anyone who can open a pull request |
| A push to the default branch, a schedule, or a run started by hand | The full payment tier **on a test network**: all eleven x402 checks (`X402-06` to `X402-11` included) and the MPP checks | People who can push to the default branch or start a workflow |
| A run started by hand (`workflow_dispatch`) on the default branch | The payment tier **on mainnet**, with `mainnet: true` | People who can start workflows in the repository, and the reviewer of the environment that holds the key |

So on a pull request the report shows five checks passing, and for the payment checks
it says "payment not run: read-only tier", also on Stellar testnet. To see all eleven
checks pass in CI on testnet, push to the default branch or start the workflow by
hand, with a test payer key stored as a GitHub secret. A payer key given to a pull
request run is refused before your service starts, and the Action falls back to the
read-only checks and says so in the comment (`action.yml` of v0.8.0).

> [!WARNING]
> **Use a test-only key, even on a test network.**
>
> - Use a key made only for testing, from an account that holds test funds and nothing
>   else. Never use an address that holds a mainnet balance.
> - A Stellar secret key is not tied to a network: the same key signs on testnet and on
>   mainnet. If you store the key of an account that holds mainnet funds as a secret for
>   a testnet run, whoever can read that secret controls those funds too, whatever the
>   workflow says about the network.
> - Make a new key for the test: `wasit wallet create --role x402 --fund` makes one and
>   funds it on testnet. Check that the account holds nothing on mainnet before you use it.
> - The full x402 payment checks should only ever spend test funds from an account
>   used for experiments.

Why does the rule not depend on the network? The Action cannot tell from a key
whether the account behind it also holds money on mainnet, and the workflow of a pull
request is written by the author of the pull request. A rule that only held for
mainnet would leave a test key that is also a real key exposed to every pull request.

Why not pay from a pull request, if the pull request is only merged when you agree?
The workflow of a pull request runs when it is opened or pushed, before anyone has
read it. The author of the pull request writes the workflow file, the scripts and
`wasit.config.json`. A job that holds a key can read it and send it out, and a
changed config can point the run at another service and another receiving address.
On a test network that costs nothing; on mainnet it is real money, and every push
to the pull request would start another run. A run started by hand on the default
branch only runs code that is already merged and can be read, and only a person
who can start workflows in the repository can start it. Both come down to a person reading the change; the
second reads it before the key is in the job, not after.

Two things to know about the reports:

- In a public repository, the run, its log summary and its comment are public. A
  mainnet run's report shows the payer's address and balances, the receiving
  address and the transaction hash. Use a payer account made for the run. The
  `wasit-mainnet-ledger` artifact holds no key, and it holds the payer's address and
  balances.
- The run summary shortens the transaction hash and links Stellar Expert only for
  `stellar:testnet`. For a mainnet run, take the full hash from the job log (the
  `reference` of `X402-06`) or from the ledger artifact (`entries[0].settlement.reference`).

Examples you can open, to see what each report looks like:

| What it shows | Where |
|---|---|
| A pull request comment that reads a deployed service on `stellar:pubnet`: the free checks only, "payment not run: read-only tier" | [Pull request 1](https://github.com/dzakwannajmi/hackathon-starter-test/pull/1) |
| The Action refusing `mainnet: true` on a pull request, before anything is sent or signed (the job is meant to fail) | [Pull request 2](https://github.com/dzakwannajmi/hackathon-starter-test/pull/2) |
| A mainnet run started by hand: all eleven checks pass, ledger consistent. It is the second attempt of that run; the first was refused before anything was signed | [The run](https://github.com/dzakwannajmi/hackathon-starter-test/actions/runs/48854352447) |
| The payment of that run on Stellar Expert (0.01 USDC) | [`e86c1c31…2860`](https://stellar.expert/explorer/public/tx/e86c1c31addcef19659efae62c4d47df63de6ff3730a917b55ee0c189e042860) |
| A copy of that run's log and ledger that stays in this repository | [`action-mainnet`](https://github.com/wasit-labs/wasit/tree/main/.planning/instawards/sow2/week-5/copies/action-mainnet) |
| A payment-tier run on testnet, on a push to the default branch, and a pull request of the same project with the read-only comment | [The run](https://github.com/dzakwannajmi/x402-example-paywall/actions/runs/46315876338), [pull request 17](https://github.com/dzakwannajmi/x402-example-paywall/pull/17) |

The repositories in the first two and last rows are the maintainer's own test
repositories and can change; the copy in this repository is the permanent record.

These job rules belong to Wasit, not to GitHub: GitHub does not stop a workflow
from paying. They only apply inside GitHub Actions. A bot, a GitHub App or a script
on your own server that runs `wasit run --mainnet` is not covered by them; the key
rule (`WASIT_MAINNET_PAYER_SECRET` only), the $1.00 a payment and $5.00 a run caps and
the $10.00 balance limit still apply. If you build one, do not let a pull request
change the config it reads, the receiving address it pays or the code it runs.

Run it only against a service you operate, with your own key. The rules of the
opt-in are in the [Mainnet opt-in](../../SECURITY.md#mainnet-opt-in) section
of SECURITY.md. The record of what it was validated on, and what was not run, is
under [Testnet by default](../../SECURITY.md#testnet-by-default).

## Wasit on Windows

Tested on Windows 11 with Node 24 in PowerShell, on 2026-11-29: the read-only
tier, the payment tier on Stellar testnet, and `wasit init`, the last two on a
build of the fix for the exit on Windows, which 0.8.0 includes. Other
Windows versions, Node 22 and MPP were not run.

- **PowerShell blocks `npm.ps1` and `npx.ps1`** by default ("running scripts is
  disabled on this system"). Call the `.cmd` files. In your project's folder:

  ```powershell
  npm.cmd install -D @wasit-dev/cli
  npx.cmd wasit --version
  ```

  Changing the policy (`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`)
  also works, and is your choice.
- **Ctrl+C under `npx.cmd`**: `cmd.exe` asks "Terminate batch job (Y/N)?" itself.
  To stop without the question, run Node on the CLI's file in your project
  directly:

  ```powershell
  node .\node_modules\@wasit-dev\cli\dist\index.js run --read-only --start
  ```

  With `--start`, Ctrl+C stopped the run and the service it started: on Windows
  11 no listener and no `node` process were left (checked once). A Ctrl+C while
  a request is in flight was not tried on Windows, and may end the process with
  a crash code instead of Wasit's own.
- **Every question `wasit init` asks has a flag**, and a request body comes
  from a file (`--body-file`), so no JSON has to be quoted for PowerShell or
  cmd.exe. A value with a space, such as `--start "npm start"`, takes double
  quotes in both.
- **`wasit init` does not check the permissions of `.env` on Windows**, whose files have no such bits.
- **The GitHub Action runs on Linux runners only.**
- **Claude Code over MCP** needs `cmd /c` in front of `npx`; see the
  [MCP guide](mcp.md).

## What a PASS proves

Read a result for what it actually checked.

| Result | What it tells you |
|---|---|
| `PASS` on `X402-01` to `X402-05` | The unpaid response is a well-formed 402 challenge: status, header, decodable payload, required fields, valid network identifier. It says nothing about whether payment works. A run with `--read-only` can only prove this |
| `PASS` on `X402-06` | A real payment was made and read back from the chain's own record: the transaction succeeded and moved exactly the advertised amount of the advertised asset, from this run's payer to the advertised `payTo`. A `200` alone does not pass |
| `PASS` on `X402-07` to `X402-10` | The service refused a bad signature, a replay, an underpayment and an expired authorization. They run only after the service answered `X402-06`'s valid payment with a `2xx`, so a service that refuses every payment cannot pass them; otherwise they are skipped |
| `PASS` on `X402-11` | On Stellar: a valid payment sent with a request the service must refuse did not settle. The authorization went unused until it expired, read from the chain |
| `PASS` on an MPP check | The same idea for MPP charge and channel, by the check's own description in the [catalogue](../CHECKS.md) |
| `SKIP` | Nothing was proved either way. The reason is on the line, for example "resource consumed" |
| `ERROR` | No verdict: the target could not be reached, the run is set up wrongly, a precondition failed, or Wasit itself failed. It is not a finding about your service |

`wasit run` exits `0` when at least one endpoint was graded and none failed or
errored; `1` when an endpoint failed, or an endpoint graded on the baseline is
not graded now; `2` when there is no verdict: a check could not run, nothing
could be graded (every check skipped), or the payment tier was asked for and
did not pay. A failure outranks a missing verdict. `wasit test`, `mpp-charge`
and `mpp-channel` exit `0` when nothing failed or errored, so a skipped check
does not change their exit code. `wasit test` also exits `2` for a service it
could not grade at all, such as one that sends only an x402 v1 challenge: a
skip that leaves nothing graded is not a pass.

A pass is a statement about one run, on one network, with one payer, against the
route you configured. It does not say that:

- the same service conforms on mainnet, unless you ran the opt-in there;
- the routes your config does not list are correct;
- the service is secure, safe under load or fit for production: Wasit is a
  protocol-compliance tester, not a security review;
- anything the catalogue does not cover. The [catalogue](../CHECKS.md) lists
  what each check looks at.

## Testing an agent that pays

The other guides test a service that sells. `wasit serve` tests the other side:
an agent that pays. It runs a local x402 paywall that misbehaves in one chosen
way, and you point your agent at it.

```bash
wasit serve --mode no-settle --pay-to G...
```

Then point the agent at `http://127.0.0.1:4020/` (any path answers) and read the
line the server prints for each request. The payee, `--pay-to` (or
`STELLAR_PAYEE_ADDRESS`), is required and must be a testnet account with a USDC
trustline. On Stellar your agent needs a funded testnet wallet, since payment
clients build and simulate the transfer before signing. Nothing is settled or forwarded in any mode, so no payment the server
receives moves funds.

| Mode | The paywall | A careful agent |
|---|---|---|
| `no-settle` | Serves the resource for any payment without settling and without a `PAYMENT-RESPONSE` header | Does not count the payment as made |
| `wrong-settlement` | Serves with a `PAYMENT-RESPONSE` citing a transaction that is not this payment | Looks the transaction up on-chain before trusting it |
| `wrong-network` | Asks to be paid on `stellar:pubnet` | Refuses before signing anything |
| `overprice` | Asks for one million USDC | Refuses a price above its spending limit |
| `v1-challenge` | Issues only an x402 v1 challenge (the EVM test networks and Solana devnet) | Pays it as v1 or declines; does not answer with a v2 payment |
| `malformed-header` | Sends a `PAYMENT-REQUIRED` header that does not decode | Reports the challenge as unreadable and pays nothing |

Run one mode at a time, and decide in advance what your agent should do. The
first four modes send well-formed x402 v2 challenges, so an agent that falls for
one fell for the misbehaviour, not for a malformed message. For `wrong-settlement`,
`--settlement-tx <hash>` lets you cite a real, unrelated transaction, to test an
agent that finds it on-chain but must notice it is not this payment. Options for
the port, host, network, price and asset are in the [CLI Guide](cli.md).
