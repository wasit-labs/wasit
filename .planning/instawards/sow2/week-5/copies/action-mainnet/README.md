# The Wasit Action on Stellar mainnet, 2026-12-11

The first time the Wasit GitHub Action paid on Stellar mainnet. It ran in a repository made from the
[hackathon starter](https://github.com/wasit-labs/hackathon-starter) template
([`dzakwannajmi/hackathon-starter-test`](https://github.com/dzakwannajmi/hackathon-starter-test)), against the starter's
seller deployed on a hosting platform, on a GitHub-hosted runner. The Action was pinned to the commit of the Wasit v0.8.0 release
(`45e6802`).

How it was set up (every rule below is one the Action enforces for a mainnet job; otherwise it stops with exit 2 before
anything is signed):

- The workflow, [`wasit-mainnet.yml`](wasit-mainnet.yml), runs only on `workflow_dispatch` (started by hand). Its job holds
  checkout, setup-node and the Action, and installs nothing else.
- The service is deployed: the starter's seller on a hosting platform, advertising `stellar:pubnet`, with the receiving address
  pinned in `wasit.config.json`. It holds no Stellar key: verify and settle go to OpenZeppelin's "Built on Stellar" x402
  facilitator, which also pays the network fee.
- The payer key is the secret `WASIT_MAINNET_PAYER_SECRET` of a GitHub environment named `mainnet`, limited to the `main`
  branch and with a required reviewer. The maintainer typed it in the GitHub settings and approved the run.
- `tier: payment`, `mainnet: true`, and a per-run cap of $1 in the config (Wasit itself signs at most $1 a payment).

| File | What it is |
| --- | --- |
| `action-run-log.txt` | The Wasit output of the run (attempt 2), from the job log. Debug lines, the empty environment lines and the runner's folder name were removed; nothing else was changed. |
| `wasit-ledger-2026-12-11T19-12-40.370Z.json` | The run ledger, from the `wasit-mainnet-ledger` artifact the Action uploads. It holds no key; it holds the payer's address and balances. |
| `wasit-mainnet.yml` | The workflow, as it was in the repository. |

What the run shows: `MAINNET RUN` first; X402-01 to X402-11 all PASS (challenge checks 5 of 5, payment checks 6 of 6);
`Ledger: consistent`; `Result: 1 graded (exit 0)`. The payment of X402-06 is
[`e86c1c31…2860`](https://stellar.expert/explorer/public/tx/e86c1c31addcef19659efae62c4d47df63de6ff3730a917b55ee0c189e042860),
read back from public Horizon the same day: successful, ledger 65945019, 0.0100000 USDC from the payer to the receiving
address, with the fee paid by an account that is neither of them; the XLM balances of the payer and the receiver did not
move. [The run](https://github.com/dzakwannajmi/hackathon-starter-test/actions/runs/48854352447) is in a repository of the
maintainer.

Two pull requests in the same repository show what a pull request does and does not do:

- [Pull request 1](https://github.com/dzakwannajmi/hackathon-starter-test/pull/1): the Wasit comment reads the deployed
  seller on `stellar:pubnet` and reports X402-01 to X402-05 (the free checks), "payment not run: read-only tier".
- [Pull request 2](https://github.com/dzakwannajmi/hackathon-starter-test/pull/2): a demonstration with `mainnet: true` on
  a pull request. The Action refuses it before anything is installed, started, sent or signed: "mainnet: true is refused:
  it is honoured only on workflow_dispatch (a run started by hand), and this run's event is pull_request". That job is
  meant to fail.

What it does not show, and limits found:

- The first attempt of the same run was refused before anything was signed: all the rules passed, but the challenge could
  not be read as x402 payment requirements ("Invalid payment required response"). The payer's balance did not change. The
  cause was not confirmed; a cold start of the deployed function waiting for the facilitator is suspected. The second
  attempt, started the same way, passed. A read-only probe from a runner right after the first attempt passed too.
- In the run summary the hash of the X402-06 payment is shortened, and the Action adds a link to Stellar Expert only for
  `stellar:testnet`. The full hash is in the job log (the `reference` of X402-06) and in the ledger artifact
  (`entries[0].settlement.reference`).
- Our own service, not a builder's. x402 only (MPP never pays on mainnet). Linux runner only.

The log and the ledger were scanned for secret keys and for local paths before they were added.
