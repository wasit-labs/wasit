# A paid mainnet run through the OpenZeppelin facilitator, 2026-12-11

Run by the maintainer in a terminal on the maintainer's own machine, with `npx @wasit-dev/cli@0.8.0` (the release on
npm, `latest`), against our own seller on 127.0.0.1, on Stellar mainnet (`stellar:pubnet`), x402 only, a POST route
priced at $0.01 with its reject case (a body without `topic` is refused with HTTP 400).

The difference from the [run of the same morning](../mainnet-run-080/): there our seller settled the payments itself
with its own facilitator key. Here the seller holds **no Stellar key**: it hands verify and settle to OpenZeppelin's
"Built on Stellar" x402 facilitator (`https://channels.openzeppelin.com/x402`, listed in
[Stellar's documentation](https://developers.stellar.org/docs/build/agentic-payments/x402/built-on-stellar)), with an API
key, and the facilitator pays the network fee. This is the setup a builder can use on mainnet without running a
facilitator. The command was `wasit run --mainnet --env mainnet --ledger-dir ./ledgers`, after `wasit run --dry-run`.

| File | What it is |
| --- | --- |
| `mainnet-run-oz.txt` | The terminal output as printed. Only the local folder path in two lines was replaced with `./ledgers/`. |
| `wasit-ledger-2026-12-11T13-25-21.608Z.json` | The run ledger Wasit wrote before each signature (it records `wasit.cli` and `wasit.core` 0.8.0). |

What the run shows: X402-01 to X402-11 all PASS; `Ledger: consistent`; `Result: 1 graded (exit 0)`. The facilitator
refused the bad payments with its own reasons (X402-07 and X402-08 `invalid_exact_stellar_payload_simulation_failed`,
X402-09 `invalid_exact_stellar_payload_wrong_amount`, X402-10 `invalid_exact_stellar_payload_auth_already_expired`), and
the payment sent with the refused request was not taken (X402-11). The payment of X402-06 is
[`13da02c8…372e`](https://stellar.expert/explorer/public/tx/13da02c8ba622b544c43109808cb1c5b4a8b82d1ddc5e2acecaab127e32f372e),
read back from public Horizon on the same day: successful, ledger 65940851, 0.0100000 USDC from the payer to the
receiving address; the fee was paid by an account that is neither the payer nor the receiver, and the XLM balances of
the payer and the receiver did not move.

What it does not show: a run by a builder on a service of theirs, MPP on mainnet (never paid there), Windows. It is our
own use of a public facilitator, not an agreement with OpenZeppelin.
Neither file holds a key; both were scanned for secret keys before they were added.
