# Configuration

Two things configure Wasit. `wasit.config.json` describes your service: its
environments and its paid endpoints. It is committed, so it never holds a
secret; `wasit init` writes it, and `wasit run` and the GitHub Action read it.
Environment variables carry the keys and nothing else. The CLI also loads a
`.env` file from the folder it runs in, except `wasit run` in CI and with
`--mainnet`. Keep `.env` out of git. Nothing is needed for a read-only x402 run.

**Testnet keys only.** Several checks settle real transactions. Do not put a
mainnet key in `.env` or in any variable below. The one mainnet key,
`WASIT_MAINNET_PAYER_SECRET`, is exported in your shell for one run: see
[The mainnet opt-in](guides.md#the-mainnet-opt-in).

## The config file

`wasit init` writes this file for one route at a time, and adds to it. A
shortened example:

```json
{
  "version": 1,
  "service": {
    "start": "npm start",
    "ready": { "url": "http://127.0.0.1:3000/", "timeoutSeconds": 60 }
  },
  "defaultEnvironment": "local",
  "environments": {
    "local": {
      "baseUrl": "http://127.0.0.1:3000",
      "network": "stellar:testnet",
      "operatedByMe": true,
      "pinned": { "payTo": "G...", "asset": "C..." }
    }
  },
  "endpoints": [
    { "name": "weather", "protocol": "x402", "path": "/api/weather", "method": "GET" },
    {
      "name": "summarize",
      "protocol": "x402",
      "path": "/api/summarize",
      "method": "POST",
      "body": { "text": "hello" },
      "reject": { "body": { "text": "" }, "note": "empty text must be refused" }
    }
  ]
}
```

| Key | Required | What it holds |
|---|---|---|
| `version` | yes | `1`, the only version |
| `service` | no | `start`, the command that starts the service (one line, at most 500 characters), and `ready`, `{ "url", "timeoutSeconds" }`: an address on this machine to wait for, 1 to 600 seconds. Read by `wasit run --start` |
| `defaultEnvironment` | no | The environment `wasit run` uses without `--env`. Without it, a file with one environment uses that one |
| `environments` | yes | At least one, by name |
| `endpoints` | yes | 1 to 50, each run against the chosen environment |
| `$schema` | no | A string of at most 200 characters, for your editor |

Each environment:

| Key | Default | What it holds |
|---|---|---|
| `baseUrl` | required | An http(s) URL with no credentials, query or fragment, and no trailing slash |
| `network` | `stellar:testnet` | A CAIP-2 network id |
| `operatedByMe` | `false` | Must be `true` for any payment check to run on this environment: Wasit pays only a service its operator runs |
| `pinned` | — | `{ "payTo", "asset" }`: the payment checks pay only this payee and this asset. A mainnet run needs it, pinned to mainnet USDC |
| `rpcUrl` | the network's default | The RPC the run reads the chain through; `WASIT_RPC_URL` wins. No credentials, query or fragment: an RPC that needs a key goes in `WASIT_RPC_URL` |
| `maxRunUsd` | — | Lowers the per-run cap: above 0 and at most 5. Nothing in the file can raise a cap |

Each endpoint:

| Key | Default | What it holds |
|---|---|---|
| `name` | required | 1 to 64 letters, digits, dots, underscores or hyphens, starting with a letter or digit, unique in the file |
| `protocol` | required | `x402`, `mpp-charge` or `mpp-channel` |
| `path` | required | Starts with a single `/` and is joined to `baseUrl`; it may carry a query, and a path that would leave the origin of `baseUrl` is refused |
| `method` | `GET` | The HTTP method |
| `headers` | — | Header names to string values. A header named like a credential (`authorization`, `cookie`, or a name with `key`, `token`, `secret` or `password` in it) is refused: send it in a `WASIT_HEADER_<NAME>` variable |
| `body` | — | A JSON value, which Wasit serialises, or a string, sent as it is. At most 64 KiB, and not with `GET` or `HEAD` |
| `reject` | — | x402: the request the service must refuse, for `X402-11`. A `method`, `headers` or `body` over the endpoint's own request, and a one-line `note` |
| `channel` | — | `mpp-channel` only: the channel contract (`C...`) commitments are signed for |
| `expect` | — | `mpp-channel` only: `token` (`C...`), `from` and `to` (`G...`), and `refundWaitingPeriod` in ledgers, which `MPP-10` checks on chain |

The loader is strict. A key it does not know is refused by name, so a
misspelt setting is never dropped in silence. A key named like a secret, the
mainnet opt-in, the channel close of `MPP-13` or a per-payment cap is refused
with its own reason, and so is any value shaped like a Stellar secret key. An
error names the key, never the value.

## What each check needs

| Checks | Required |
|---|---|
| `X402-01`–`05` | nothing |
| `X402-06`–`10` on Stellar | `STELLAR_PRIVATE_KEY` |
| `X402-06`–`10` on Base Sepolia (`eip155:84532`) or Ethereum Sepolia (`eip155:11155111`) | `EVM_PRIVATE_KEY` |
| `X402-06`–`10` on Solana devnet (`solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1`) | `SVM_PRIVATE_KEY` |
| `X402-11` | `STELLAR_PRIVATE_KEY`, through `wasit run`, for an endpoint with a `reject` case |
| `MPP-01` | `MPP_PAYER_SECRET` |
| `MPP-10`–`12`, `14` | `COMMITMENT_SECRET_HEX` |
| `MPP-13` | the above, plus `CHANNEL_CONTRACT_DISPOSABLE` and an explicit opt-in (`wasit mpp-channel` and the MCP server only) |
| `MPP-10` parameters | the endpoint's `expect` in the config, or `--expect-token`, `--expect-from`, `--expect-to`, `--expect-refund-period` |

The network is the config environment's `network` for `wasit run`, and
`--network` (MCP: `network`) for the single-URL commands, whose MPP default is
`MPP_STELLAR_NETWORK`, else `stellar:testnet`. Other variables:

| Variable | What it does |
|---|---|
| `WASIT_RPC_URL` | The RPC for the run, over the config's `rpcUrl`. Started with it, the MCP server uses it for every call and refuses an `rpcUrl` argument |
| `WASIT_HEADER_<NAME>` | Sends the header `<NAME>` (upper case, `_` for `-`) with every request of `wasit run` and `wasit init`. Its value is never printed |
| `WASIT_MAINNET_PAYER_SECRET` | The key of a mainnet run, from the shell only. See [The mainnet opt-in](guides.md#the-mainnet-opt-in) |
| `WASIT_USDC_DISTRIBUTOR_SECRET` | A testnet account `wasit wallet fund --asset usdc` sends USDC from |

The fixture servers need their own values — see `.env.example` in a checkout.
Those are only required to run the bundled fixtures, not to test a service.

## Networks

MPP pays on `stellar:testnet` only: any other network is refused before
anything is sent.

The payment checks pay on test networks. The one exception is the mainnet
opt-in, which pays x402 on `stellar:pubnet` in USDC only; any other
payment on `stellar:pubnet` is refused before a key is read. Only testnet has a
default RPC endpoint. Pubnet deliberately has none, so a mainnet run must name
an https RPC that serves it (`rpcUrl` or `WASIT_RPC_URL`) rather than silently
reaching a third-party node.

The x402 payment checks also pay on Base Sepolia (`eip155:84532`), through
`--network` (MCP: `network`), with the payer key in `EVM_PRIVATE_KEY`. Its
default RPC endpoint is Base's public `https://sepolia.base.org`, overridable
with `--rpc-url`. They pay on Ethereum Sepolia (`eip155:11155111`) with the same
`EVM_PRIVATE_KEY`, through viem's default Sepolia endpoint
`https://11155111.rpc.thirdweb.com` unless `--rpc-url` names another. The public
x402.org facilitator does not settle Ethereum Sepolia. They pay on Solana devnet too
(`solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1`), with the payer key in `SVM_PRIVATE_KEY`
and the public `https://api.devnet.solana.com` as the default RPC endpoint. Any other
network gets the read-only checks only.

## Getting testnet keys

The short way, for a route on Stellar testnet: `wasit init --setup-keys` writes
the key to `.env`, funds it and gets it test USDC (see
[Init](cli.md#init)). `wasit wallet create` prints a key to paste instead (see
[Wallet setup](cli.md#wallet-setup)). By hand, with the Stellar CLI:

```bash
stellar keys generate --network testnet <name>
stellar keys address <name>
stellar keys show <name>
```

Fund an account through friendbot:

```bash
curl "https://friendbot.stellar.org/?addr=<G...>"
```

`COMMITMENT_SECRET_HEX` is a raw ed25519 seed in hex, not a Stellar `S...`
string — it signs channel commitments directly rather than transactions.

For Base Sepolia, `EVM_PRIVATE_KEY` is a raw private key, `0x` followed by 64
hex characters, from `wasit wallet create --role x402 --network eip155:84532`,
any EVM wallet, or `viem`'s `generatePrivateKey()`. The
payer needs Base Sepolia USDC, from https://faucet.circle.com, and **no ETH**:
the facilitator pays the gas (the `exact` scheme's EIP-3009 method). A target
that uses Permit2 instead needs no ETH either when it offers the
`eip2612GasSponsoring` extension; without it, the payer must approve Permit2
once on-chain, which needs gas, and a run without that approval reports
`ERROR (setup)`. A wrong or malformed key is reported at `PREFLIGHT` before
anything is sent, without echoing it.

On Ethereum Sepolia the same key pays in Circle's USDC
(`0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238`), from https://faucet.circle.com (network
Ethereum Sepolia), and again needs no ETH. Wasit's own Ethereum Sepolia fixture runs the
SDK's facilitator itself, paying the gas from `EVM_FACILITATOR_PRIVATE_KEY`, which needs
Sepolia ETH; that key is for the fixture only.

For Solana devnet, `SVM_PRIVATE_KEY` is the base58 encoding of the keypair's 64
bytes (seed, then public key), the form wallets export and `wasit wallet create
--role x402 --network solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1` prints. The payer needs devnet USDC
of the SDK's default mint, `4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU`, from
https://faucet.circle.com (network Solana Devnet), and **no SOL**: the facilitator signs as fee payer and pays the fee. The payee's USDC token
account must exist before the first payment, since the payment's transaction does
not create it. A keypair whose public half does not belong to its seed, or any
malformed key, is reported at `PREFLIGHT` without echoing it.

## The disposable channel

`MPP-13` closes a channel permanently. `CHANNEL_CONTRACT_DISPOSABLE` should name
a channel opened for the purpose of being destroyed, never the one under active
test. After a successful `MPP-13` run that channel is spent and a new one must
be opened before the check can run again.
