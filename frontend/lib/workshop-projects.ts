/**
 * The mini agents submitted to the workshop, shown on the Projects tab and on one page per project.
 *
 * `description` is the builder's own answer "What your mini agent does" from their Wasit report issue, word for
 * word. A report is listed only when it ticks all three consent boxes (quote, link, name). A project without a
 * report issue carries its repository's own description and no Wasit result.
 * The first ten are the best builders, in the order they were announced; the page shows no rank or score.
 */

export type WorkshopProject = {
  slug: string
  /** Number of the Wasit report issue; absent when the builder submitted no report. */
  issue?: number
  name: string
  builder: string
  best: boolean
  repo: string
  description: string
  /** Categories shown on the card, chosen by the Wasit Labs team. */
  tags: string[]
  /** Live demo, from the repository's homepage field. */
  website?: string
  /** The builder's live service on Stellar mainnet, as posted in the report issue. */
  mainnetUrl?: string
  /** Product demo published by the builder. */
  demo?: string
  /** File under /public; a plain profile icon is shown while there is none. */
  logo?: string
  /** Read from GitHub on GITHUB_AS_OF. */
  github: { lastPush: string; openIssues: number; stars: number; language: string }
  /** X402-06 transaction of the builder's paid Wasit run on Stellar mainnet. */
  mainnetTx?: string
}

export const GITHUB_AS_OF = "2026-12-26"

export const WORKSHOP_PROJECTS: WorkshopProject[] = [
  {
    "slug": "sealed",
    "issue": 114,
    "name": "Sealed",
    "builder": "Martin Machiebe",
    "best": true,
    "demo": "https://sealed-stellar.vercel.app/demo.mp4",
    "repo": "https://github.com/martinvibes/sealed",
    "description": "Sealed sells one answer over x402: can the code at this Stellar contract address still be changed, and by whom? An AI agent pays $0.01 in USDC and asks before it deposits into, approves or calls a contract. It is live at https://sealed-stellar.vercel.app (test money only): look a contract up for free, or let the page open a throwaway wallet and pay the API.",
    "mainnetTx": "45a8b6868b7ec1d2866514d04f23e1b53bf350fbdd3e14d274199eb7769425ef",
    "mainnetUrl": "https://sealed-mainnet.vercel.app",
    "logo": "/community/projects/sealed.svg",
    "tags": [
      "Security"
    ],
    "website": "https://sealed-stellar.vercel.app",
    "github": {
      "lastPush": "2026-12-26",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "tender",
    "issue": 116,
    "name": "Tender",
    "builder": "Gusti Randa",
    "best": true,
    "demo": "https://youtu.be/DCBL9deSk78",
    "repo": "https://github.com/vugn/tender",
    "description": "Tender (live on testnet at https://tender.randa.my.id, on npm as @tenderlabs/tender) lets an AI agent pay any x402 price on Stellar with the money it already holds: it buys exactly the missing USDC on Stellar's exchange, inside limits its owner sets, and pays the seller. It is for people whose agents hold euros or lumens while sellers price in dollars: on Stellar mainnet it has paid Stellar's own x402 demo shop with real euros, and the sample shop that Wasit tests sells a check of a bank account number (IBAN) for $0.01.",
    "mainnetTx": "d099161c019de8e47629f80169b2f0964da5fce2abf170f578a19a5cf18c06f6",
    "logo": "/community/projects/tender.svg",
    "tags": [
      "Payments"
    ],
    "website": "https://tender.randa.my.id",
    "github": {
      "lastPush": "2026-12-26",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "qris-guard",
    "issue": 122,
    "name": "QRIS Guard",
    "builder": "Fajrin Firmana",
    "best": true,
    "demo": "https://youtu.be/20vDg_WW9YI",
    "repo": "https://github.com/fxjrin/qris-guard",
    "description": "QRIS Guard sells a check of a QRIS code, Indonesia's national QR payment standard, for $0.01 over x402. An agent sends the code and the merchant and amount it expects, and gets ok, caution or do_not_pay with the reasons, so it does not pay a swapped or edited code.",
    "mainnetTx": "ea85b6a86b9628bc4d2a170acb1c3544c60ac20ab23fb516bad6eccf70f85734",
    "logo": "/community/projects/qris-guard.svg",
    "tags": [
      "Payments",
      "Security"
    ],
    "website": "https://qris-guard.vercel.app",
    "github": {
      "lastPush": "2026-12-24",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "tilik",
    "issue": 107,
    "name": "Tilik",
    "logo": "/community/projects/tilik.svg",
    "builder": "Aditya Rahman",
    "best": true,
    "mainnetTx": "194057bd79c362f5d58044adabe53f624dda524d40ce7e72c2b5d4be80a369f7",
    "demo": "https://youtu.be/FmPshlu34DY",
    "repo": "https://github.com/mathfha/tilik-xdr-guard",
    "description": "Tilik is a Blowfish-style live Soroban simulator and pre-sign XDR firewall sold over x402 (POST /audit-xdr, $0.01 USDC per call) for autonomous AI agents on Stellar. Before an agent signs an external TransactionEnvelope XDR, Tilik simulates Soroban contracts live via Soroban RPC to predict exact balance diffs, VM reverts, and hidden inner-contract drains, inspects counterparties on Horizon (unfunded accounts, missing USDC trustlines, clawback flags), and enforces caller-supplied policies.",
    "tags": [
      "Security"
    ],
    "website": "https://tilik-xdr-guard.vercel.app",
    "github": {
      "lastPush": "2026-12-22",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "hashguard",
    "issue": 113,
    "name": "HashGuard x402",
    "logo": "/community/projects/hashguard.png",
    "builder": "Azhar Aufa",
    "best": true,
    "repo": "https://github.com/rebelchain/hashguard-x402",
    "description": "An atomic buyer-protected digital goods seller on Stellar x402 v2 paired with a guarded testnet buyer agent CLI (100% deterministic, zero external LLM/API dependencies). Buyers commit to an expected SHA-256 content digest before payment; the seller verifies actualSha256 === listing.contentSha256 && actualSha256 === expectedSha256 before settlement and refuses mismatches or corrupt catalog entries with HTTP 422 (zero settlement). The buyer agent enforces 15 pre-sign guards before reading STELLAR_PRIVATE_KEY, then verifies Soroban getLatestLedger recency, resultMetaXdr SAC transfer events (asset/from/to/amount), and client-side content SHA-256.",
    "mainnetTx": "fc9413bb99ed94352415eb201a71e5b5ef9964425ea04404bd4505362c967972",
    "tags": [
      "Commerce"
    ],
    "github": {
      "lastPush": "2026-12-23",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "payguard",
    "issue": 117,
    "name": "PayGuard",
    "builder": "Muhammad Ridho Aqsha",
    "best": true,
    "repo": "https://github.com/Edo-Muhammad/payguard",
    "description": "PayGuard sells a safety check for agents that buy over x402: for $0.01 it reads another seller's 402 offer and answers pay, caution or do_not_pay, with the reasons. It is for AI agents that would otherwise sign an offer from a server they do not know.",
    "mainnetTx": "052ebbbf0555bf13863f33fbe7ee7f0e736a80567147fedcc7755561f3059f7a",
    "mainnetUrl": "https://payguard-334y.vercel.app",
    "logo": "/community/projects/payguard.svg",
    "tags": [
      "Security"
    ],
    "github": {
      "lastPush": "2026-12-26",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "anchor-finder",
    "issue": 108,
    "name": "Anchor Finder",
    "builder": "Muhammad Adam Yazid Bustami",
    "best": true,
    "website": "https://wasit-mini-agent.vercel.app",
    "repo": "https://github.com/MazySoHee/wasit-mini-agent",
    "description": "Anchor Finder: send a Stellar anchor's home domain or one of its assets (CODE:ISSUER), pay $0.01 in USDC over x402, and get back what that anchor offers: its currencies, its SEP services (6, 10, 12, 24, 31, 38), and per asset whether deposit and withdrawal are enabled, with limits and fees. It is for wallets, apps and AI agents that need an on-ramp or off-ramp and must find out first which anchor supports which asset, without reading each stellar.toml and /info by hand.",
    "mainnetTx": "7af142a9204364cd9e3438fc6d74f99676447def421a0fd530b2a100e831abc0",
    "logo": "/community/projects/anchor-finder.svg",
    "tags": [
      "Data"
    ],
    "github": {
      "lastPush": "2026-12-26",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "stellar-asset-risk",
    "issue": 112,
    "name": "Stellar Asset Risk Check",
    "logo": "/community/projects/asset-risk.png",
    "builder": "Rizky Fadillah",
    "best": true,
    "repo": "https://github.com/RizkyFdllhh/stellar-asset-risk",
    "description": "A paid x402 service on Stellar that sells one verdict for $0.01: what the issuer of an asset can do to a holder's balance — freeze it, claw it back, or neither. It is for any wallet, agent or exchange that is about to accept an asset it does not control, and it reads the four flags from Horizon, which is public.",
    "mainnetTx": "00d7dcfaebf5b3c59825e1d99be507db894c27e52420e3be2857fafa9a87c976",
    "tags": [
      "Data",
      "Security"
    ],
    "github": {
      "lastPush": "2026-12-23",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "hijri-date",
    "issue": 106,
    "name": "Hijri Date x402",
    "builder": "Muhammad David Almadani",
    "best": true,
    "demo": "https://youtu.be/Nc2APJPBEto",
    "website": "https://hijri-date-x402.vercel.app",
    "repo": "https://github.com/davidalmadani07-wq/hijri-date-x402",
    "description": "It sells Gregorian ↔ Hijri (Islamic calendar) date conversion over x402 on Stellar: one POST /convert costs $0.01 in USDC and returns the converted date with month and weekday names in English and Indonesian. It is for apps and AI agents that need Hijri dates (fasting days, holidays, event planning) without running their own calendar code.",
    "mainnetTx": "575f3c9e2a24d2f79a740ba1f2687985a09b95aa1cecbcdebbcaf84708e674db",
    "logo": "/community/projects/hijri-date.png",
    "tags": [
      "Utilities"
    ],
    "github": {
      "lastPush": "2026-12-22",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "lunice",
    "issue": 105,
    "name": "Lunice",
    "builder": "Rega Rizkan Azizan",
    "best": true,
    "repo": "https://github.com/ZenRega38/lunice",
    "description": "Lunice sells receipts over x402. An agent sends a Stellar transaction hash, pays $0.01 in USDC, and gets back whether the payment really landed (PAID, FAILED or NOT_FOUND) with the ledger, the close time and every transfer, read from Horizon. It is for agents and bots that must confirm a payment before they ship, unlock or release something.",
    "mainnetTx": "d0083806aaee79a542cc7b0db01820e324a3ca23b9a660927fc410af796dad46",
    "logo": "/community/projects/lunice.svg",
    "tags": [
      "Data"
    ],
    "website": "https://lunice.vercel.app",
    "github": {
      "lastPush": "2026-12-21",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "peeza",
    "issue": 109,
    "name": "Peeza",
    "builder": "fijamushofaini77",
    "best": false,
    "demo": "https://drive.google.com/file/d/114jgwbDK8IsdYaaongsBc17-SHowUoL4/view?usp=drive_link",
    "repo": "https://github.com/fijamushofaini77/peeza",
    "description": "Peeza answers whether a Stellar address can receive USDC right now, sold over x402 for $0.01 a call. It is for agents and wallets that want to check the receiver before they send a payment.",
    "tags": [
      "Payments"
    ],
    "github": {
      "lastPush": "2026-12-22",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "minimum-balance",
    "issue": 110,
    "name": "Stellar Minimum Balance API",
    "builder": "Sahrawardi-Dev",
    "best": false,
    "repo": "https://github.com/Sahrawardi-Dev/stellar-minimum-balance-api",
    "description": "It sells one answer over x402: the minimum XLM balance a Stellar account must hold for its trustlines, offers, signers, data entries and sponsorships, with the formula, for $0.01 in USDC a call. It is for agents, bots and wallets that create or change Stellar accounts and must know the reserve before they send a transaction.",
    "tags": [
      "Utilities"
    ],
    "github": {
      "lastPush": "2026-12-23",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "molarity",
    "issue": 115,
    "name": "Molarity Calculator Agent",
    "builder": "dilah777",
    "best": false,
    "repo": "https://github.com/dilah777/molarity-calc-agent",
    "description": "An x402 v2 paid API service on Stellar that sells molarity calculations (M = n/V) from moles and volumeLiters for $0.01 USDC per valid request, designed for chemistry students, educators, and automated lab agents. Invalid or non-positive inputs are rejected with HTTP 400 before payment settlement.",
    "tags": [
      "Education"
    ],
    "github": {
      "lastPush": "2026-12-23",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "addie402",
    "issue": 118,
    "name": "Addie402",
    "builder": "0xlazycompiler",
    "best": false,
    "demo": "https://youtu.be/C6CYoTFuyrU",
    "repo": "https://github.com/0xlazycompiler/addie402",
    "description": "Addie402 is an AI-only checkout lane for ordinary stores: a budgeted buyer agent compares three demo campus stores, quotes for free, and pays exactly the cart total over x402 on Stellar (dynamic pricing read from the request body). Pattern adapted from the x402 Shopify Commerce hackathon winner, credited in the README; no real Shopify integration.",
    "logo": "/community/projects/addie402.png",
    "tags": [
      "Commerce"
    ],
    "website": "https://addie402.conoisseur.xyz",
    "github": {
      "lastPush": "2026-12-24",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "faucet-lookup",
    "issue": 120,
    "name": "Testnet Faucet Lookup",
    "builder": "maulanaamd",
    "best": false,
    "demo": "https://youtu.be/NJkzvFg8SWI",
    "repo": "https://github.com/maulanaamd/faucet-lookup",
    "description": "It sells answers to one question: where to get free test tokens for a testnet. You send a network name such as sepolia and get its chain ID, faucet links, what each faucet requires, and short tips, for $0.01 in USDC over x402 on Stellar. It is for developers and AI agents, who can pay for one answer without an account or an API key",
    "tags": [
      "Developer tools"
    ],
    "github": {
      "lastPush": "2026-12-24",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "vestra",
    "issue": 121,
    "name": "Vestra Info Agent",
    "builder": "fydhkhan-arch",
    "best": false,
    "repo": "https://github.com/fydhkhan-arch/wasit-vestra",
    "description": "Vestra Info Agent sells information about Vestra (Veralent Stratomic), a competition series for the anniversary of MAN Insan Cendekia Tanah Laut, open to junior high students in South and Central Kalimantan. A client pays $0.01 over x402 on Stellar and receives the event details.",
    "tags": [
      "Information"
    ],
    "github": {
      "lastPush": "2026-12-24",
      "openIssues": 1,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "error-translator",
    "issue": 123,
    "name": "Beginner Error Translator",
    "builder": "rizkymhmd06",
    "best": false,
    "repo": "https://github.com/rizkymhmd06/penerjemah-error-x402",
    "description": "It sells explanations of terminal errors over x402: an agent sends an error message and gets its meaning and fix steps in Indonesian, for beginners.",
    "tags": [
      "Developer tools"
    ],
    "github": {
      "lastPush": "2026-12-24",
      "openIssues": 0,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "stellar-fee-oracle",
    "issue": 124,
    "name": "Stellar Fee Oracle",
    "builder": "brayone-no-xv",
    "best": false,
    "repo": "https://github.com/brayone-no-xv/stellar-fee-oracle",
    "description": "Stellar Fee Oracle sells pay-per-call Machine Learning transaction fee forecasts ($0.01 USDC per valid request over HTTP 402 / x402 on Stellar) for Web3 developers, wallets, and automated trading agents. Given prior Stellar ledger telemetry and fee-bid buckets, it predicts the next-ledger P90 priority fee per operation (stroops), total fee in XLM, and congestion level (normal, elevated, surge) via a FastAPI Extra Trees model while refusing invalid payloads with HTTP 400 without settling funds.",
    "tags": [
      "Data"
    ],
    "github": {
      "lastPush": "2026-12-25",
      "openIssues": 1,
      "stars": 0,
      "language": "JavaScript"
    }
  },
  {
    "slug": "stellar-xlm-watcher",
    "name": "Stellar XLM Watcher",
    "builder": "zinct",
    "best": false,
    "repo": "https://github.com/zinct/stellar-xlm-watcher",
    "description": "Lightweight headless Go service that monitors Stellar addresses via Horizon SSE and sends incoming XLM notifications to a Discord webhook",
    "tags": [
      "Monitoring"
    ],
    "github": {
      "lastPush": "2026-08-27",
      "openIssues": 0,
      "stars": 0,
      "language": "Go"
    }
  }
]
