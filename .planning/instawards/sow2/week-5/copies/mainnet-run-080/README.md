# The paid mainnet run of the released 0.8.0, 2026-12-11

Run by the maintainer in a terminal on the maintainer's own machine, with `npx @wasit-dev/cli@0.8.0` (the release on npm,
`latest`), against our own example seller on 127.0.0.1, on Stellar mainnet (`stellar:pubnet`), x402 only, the route
priced at $0.01 with its reject case. The command was
`wasit run --mainnet --env mainnet --endpoint quote --ledger-dir ./ledgers`, after `wasit run --dry-run`.

| File | What it is |
| --- | --- |
| `mainnet-run-0.8.0.txt` | The terminal output as printed. Only the local folder path in two lines was replaced with `./ledgers/`. |
| `wasit-ledger-2026-12-11T01-51-10.274Z.json` | The run ledger Wasit wrote before each signature (it records `wasit.cli` and `wasit.core` 0.8.0). |

What the run shows: X402-01 to X402-11 all PASS; `Ledger: consistent`; `Result: 1 graded (exit 0)`. The payment of
X402-06 is [`edb234bc…e8c7`](https://stellar.expert/explorer/public/tx/edb234bc2d6bd8385b0940786c1a4b09541b4de0f8f94f59838e80b6b514e8c7),
read back from public Horizon on the same day: successful, ledger 65932523, 0.0100000 USDC from the payer to the receiving
address.

What it does not show: a run by a builder on a service of theirs, MPP on mainnet (never paid there), Windows.
Neither file holds a key; both were scanned for secret keys before they were added.
