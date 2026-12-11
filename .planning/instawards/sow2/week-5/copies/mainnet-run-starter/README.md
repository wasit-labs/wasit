# A paid mainnet run of the hackathon starter, 2026-12-11

Run by the maintainer in a terminal on the maintainer's own machine, with `npx @wasit-dev/cli@0.8.0` (the release on
npm, `latest`), on Stellar mainnet (`stellar:pubnet`), x402 only, at 18:14 UTC. The service was a copy of the
[hackathon starter](https://github.com/wasit-labs/hackathon-starter) (commit `dc06db1`), a template repository for
hackathon teams, with only our own receiving address filled in, started as its README says
(`X402_NETWORK=stellar:pubnet npm start`, on 127.0.0.1:4414). The steps were the README's Step 6: `wasit run --dry-run
--env mainnet` (worst case $0.045 of the $1.00 cap the starter's config sets), then `wasit run --mainnet --env mainnet
--ledger-dir ./ledgers`.

The starter holds no Stellar key: verify and settle go to OpenZeppelin's "Built on Stellar" x402 facilitator, as in the
[run of the same afternoon](../mainnet-run-oz/), and the facilitator pays the network fee. What is new here is the
starter itself: its own code and dependency versions, and the steps a team follows.

| File | What it is |
| --- | --- |
| `mainnet-run-starter.txt` | The terminal output as printed. Only the local folder path in two lines was replaced with `./ledgers/`. |
| `wasit-ledger-2026-12-11T18-14-29.068Z.json` | The run ledger Wasit wrote before each signature (it records `wasit.cli` and `wasit.core` 0.8.0). |

What the run shows: X402-01 to X402-11 all PASS; `Ledger: consistent`; `Result: 1 graded (exit 0)`. The payment of
X402-06 is [`5fa0aa81…8084`](https://stellar.expert/explorer/public/tx/5fa0aa817f5462f10b9a9c73ddad264f612a6cdd6b03e488f219d0e1555a8084),
read back from public Horizon on the same day: successful, ledger 65944320, 0.0100000 USDC from the payer to the
receiving address; the fee was paid by an account that is neither of them, and the XLM balances of the payer and the
receiver did not move.

The starter's workflow was also run in a repository made from the template
([`dzakwannajmi/hackathon-starter-test`](https://github.com/dzakwannajmi/hackathon-starter-test), 2026-12-11): before
the receiving address was set, it stopped with the starter's message about the placeholder address, as its README says;
after it, on a push and on [a pull request](https://github.com/dzakwannajmi/hackathon-starter-test/pull/1), X402-01 to
X402-05 passed on Stellar testnet and Wasit wrote its report on the pull request.

What it does not show: a run by a hackathon team or a builder on a service of theirs, MPP on mainnet (never paid there),
Windows. It is our own use of a public facilitator, not an agreement with OpenZeppelin.
Neither file holds a key; both were scanned for secret keys before they were added.
