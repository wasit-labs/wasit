/**
 * Content of /hackathon. Everything here is edited by hand and reviewed by
 * Najmi before it is merged: the pages render only what this file holds.
 *
 * Showcase entries come from each hackathon's submission form (Tally).
 * Submission text is untrusted: it is rendered as plain text only, and a link
 * is shown only if it passes `safeHttpsUrl`. An entry is added to a
 * hackathon's `showcase` after the owner has read it, checked that the
 * submitter ticked the public-showcase consent, and (for a "verified" badge)
 * read the transaction on the chain.
 *
 * A hackathon's status (live, coming soon, ended) is never typed in: code
 * works it out from its dates.
 */

export type ShowcaseEntry = {
  name: string
  team: string
  /** One sentence, plain text. */
  summary: string
  repoUrl: string
  demoUrl?: string
  network: "testnet"
  /** Hash of a payment the project's Wasit run settled on a test network. */
  txHash?: string
  /** True only after the transaction was read from the chain by the owner. */
  verified?: boolean
  /** GitHub usernames of the builders, from the form. Shown only with the consent box ticked. */
  members?: string[]
}

/** A titled list of requirements. `warning`, when set, is shown in a warning box above the list. */
export type RequirementGroup = { group: string; items: string[]; warning?: string }
export type JudgingCriterion = { name: string; text: string }
export type TermsSection = { title: string; items: string[] }
export type Track = { name: string; description: string }
export type Winner = { place: string; project: string; team: string }
export type Faq = { q: string; a: string }
export type IdeaGroup = { group: string; items: { title: string; text: string }[] }
export type ResourceGroup = { group: string; intro?: string; links: { label: string; href: string; note: string }[] }

export type Hackathon = {
  slug: string
  name: string
  /** Who runs it, shown on the card. */
  host: string
  /** One short line shown on the card in the list. */
  tagline: string
  /** One or two plain sentences for the event page. */
  summary: string
  /** ISO dates (YYYY-MM-DD) once decided. null renders "Dates to be announced". */
  starts: string | null
  ends: string | null
  /** ISO date or date-time of the winners announcement. null renders "To be announced". */
  winnersAnnounced: string | null
  /** A short plain note under Key dates (for example, that judging can take longer than planned). */
  judgingNote: string | null
  tags: string[]
  /** Shown in the facts panel. null renders "To be announced"; never typed in before the owner decides it. */
  prizePool: string | null
  /** What the top projects can gain beyond the prize pool. Shown under Opportunities. */
  opportunities: string[]
  /** A notice shown highlighted under the opportunities. */
  opportunitiesNotice: string | null
  /** One sentence above the list of prizes. Supports **bold**. */
  prizeIntro: string | null
  /** What the pool is split between, one line each. Shown under Prizes. */
  prizeNotes: string[]
  platform: string | null
  /** The technologies the hackathon is about. */
  tech: string[]
  /** What a submission must contain. Shown on the Details tab. */
  requirements: RequirementGroup[]
  rules: string[]
  /** A notice shown highlighted under the rules. */
  rulesNotice: string | null
  /** A setup checklist to finish before the hackathon opens. Shown on the Details tab, after the rules. */
  before: RequirementGroup[]
  /** What the judges look at. Shown on the Details tab. Empty until the owner has decided them. */
  judging: JudgingCriterion[]
  /** What a project and a team must meet to take part. Shown on the Details tab. */
  eligibility: string[]
  /** Terms and conditions of the event, by section. Empty until the owner has decided them. */
  terms: TermsSection[]
  /** Empty until the owner has decided them; the page then says "to be announced". */
  tracks: Track[]
  winners: Winner[]
  faq: Faq[]
  /** Project ideas, grouped by how big they are. Shown on the Ideas tab. */
  ideas: IdeaGroup[]
  /** Links to look at for inspiration, such as what was built at earlier events. Shown on the Ideas tab, under the ideas. */
  inspiration: ResourceGroup[]
  /** Links for builders. Shown on the Resources tab. */
  resources: ResourceGroup[]
  /** The issue form where a team reports its Wasit runs. Opened before the submission form. */
  reportUrl: string | null
  /** The Tally form link. null disables the Submit button ("Opens soon"). */
  formUrl: string | null
  showcase: ShowcaseEntry[]
  /**
   * Only a listed event appears on the site: in the list, as a page, and in search.
   * Set it to true when the owner has decided the event and announces it.
   */
  listed: boolean
}

const ALL_HACKATHONS: Hackathon[] = [
  {
    slug: "mini-agent-hackathon",
    name: "Mini Agent Hackathon",
    host: "Wasit Labs",
    tagline: "Build an agent or a service that pays or gets paid, then verify it with Wasit.",
    summary:
      "Build an agent or a service that pays or gets paid over x402 on Stellar, then check it with Wasit: in CI and from your own terminal on Stellar testnet, and, to be considered among the 10 best builders, once from your own terminal on Stellar mainnet with your own funds. MPP is welcome on top of x402.",
    // Opens Sun 20 Dec 2026 00:00 WITA (UTC+8) and closes Thu 24 Dec 2026 00:00 WITA: 4 days. Stored and shown in UTC.
    // Judging 25 to 26 Dec, winners 27 Dec (Najmi, 2026-12-11).
    starts: "2026-12-19T16:00:00Z",
    ends: "2026-12-23T16:00:00Z",
    winnersAnnounced: "2026-12-27",
    judgingNote:
      "The judges review the projects on 25 and 26 Dec 2026, and the winners are announced on 27 Dec 2026. The announcement can come later if the judges need more time or if many projects are submitted, and we would rather judge carefully than quickly.",
    tags: ["x402", "MPP", "Agents"],
    prizePool: null,
    opportunities: [
      "Some projects may be invited to a follow-up conversation about next steps.",
    ],
    opportunitiesNotice: "An invitation is not guaranteed.",
    prizeIntro: "This hackathon features a **single open innovation track**.",
    prizeNotes: [],
    platform: "GitHub and Tally",
    tech: ["x402", "MPP"],
    requirements: [
      {
        group: "Project code",
        items: [
          "A public GitHub repository with the full source code of your project.",
          "Keep the repository public, so the judges can review it.",
          "A README that explains the project in detail: what it does, how to run it, and how Wasit is set up in it. The README is used to evaluate your project.",
        ],
      },
      {
        group: "Summary, overview and demo",
        items: [
          "A summary and an overview of the project, with images from the demo.",
          "A demo video. It must show the project running, explain the problem it solves, and say who it is for.",
          "The video must also show the Wasit checks running: the command line run and the CI workflow, both on Stellar testnet. A team that also did the mainnet run shows it too. Do not show your key on screen.",
        ],
      },
      {
        group: "Wasit proof",
        items: [
          "The report of your command line run on Stellar testnet, showing 11 passes (X402-01 to X402-11): the terminal output of the run, and the transaction hash from the X402-06 line.",
          "A link to the run of the Wasit workflow in your repository’s Actions tab, on Stellar testnet.",
          "An issue in the [Wasit repository](https://github.com/wasit-labs/wasit/issues/new?template=hackathon-report.yml) about the results of your Wasit runs, the command line run and the CI run: what passed, what failed or was skipped, and anything that surprised you. Open it before you submit, and put its link in the form.",
        ],
      },
      {
        group: "Mainnet proof (to be considered among the 10 best builders)",
        items: [
          "The 10 best builders are the top 3 projects and the next 7. To be considered, a team signs the mainnet tester declaration before its run, and runs `wasit run --mainnet` against its x402 service before the deadline.",
          "The report of that run, showing 11 passes (X402-01 to X402-11): the terminal output from the `MAINNET RUN` line to the `Result` line, the run ledger file, and the transaction hash from the X402-06 line.",
          "A team that does not do the mainnet run still takes part and is still judged, but is not considered among the 10 best builders.",
        ],
      },
      {
        group: "Presentation (optional)",
        items: [
          "A pitch deck that introduces your team, explains why you built the project (the problem), describes what you built (the solution), and sets out what comes next.",
        ],
      },
      {
        group: "Submit",
        items: [
          "First, open your Wasit report issue with the first link below, before you submit.",
          "Then submit your project through the Tally form with the second link below. The form asks for the links above, including the link to your report issue.",
          "Tick the box that lets us show your project on this page.",
        ],
      },
    ],
    rules: [
      "Set up the Wasit workflow first. On every pull request it runs the free checks (X402-01 to X402-05) on Stellar testnet. Use a testnet environment in your config for it. See [the GitHub Action](https://github.com/wasit-labs/wasit/tree/main/action).",
      "Every team runs `wasit run` against its x402 service from its own terminal, on Stellar testnet, and shows 11 passes (X402-01 to X402-11). Keep the report. See [the guide to test your own service](/docs/guides/own-service). X402-11 needs a `reject` case in your config and a route that refuses that request after the payment is verified; without them it is skipped. See [the check catalogue](/docs/checks/x402).",
      "To be considered among the 10 best builders (the top 3 and the next 7), a team also runs `wasit run --mainnet` against its x402 service from its own terminal, before the deadline, and shows 11 passes. It signs the mainnet tester declaration first. See [the mainnet opt-in](/docs/guides/mainnet-opt-in) and [Before the hackathon](#before-the-hackathon).",
      "On mainnet, Wasit pays real USDC, only for x402. Use a dedicated account that holds only what you accept to spend. Wasit signs at most $1 a payment and $5 a run, and the payer account may hold at most $10 in USDC. See [the payer secret](/docs/guides/payer-secret).",
      "Keep the price of your paid route as low as you can, so that the mainnet run costs little. For example, in our own mainnet run on 2026-12-11, a route at $0.01 a call planned at most $0.045, the payer needed at least $0.02 to start, and the run spent $0.01, the one payment that X402-06 makes ([the run on our public board](https://github.com/wasit-labs/wasit/tree/main/.planning/instawards/sow2/week-5/copies/mainnet-run-080)). The price of your service is not judged.",
      "Your own service, your own key, your own funds. Run Wasit only against a service you operate. Never run it against someone else’s service without their written permission.",
      "Every participant opens an issue about the results of their Wasit runs, from the command line and from CI, before submitting. The issue is part of the submission.",
      "Never commit, paste or share a key. Keep it in your shell, not in a file in your repository. In CI, a key is a GitHub secret; a pull request needs none.",
      "Your project needs an x402 route on Stellar. MPP is welcome on top of it, and Wasit checks MPP on test networks only: see the question about MPP under [Hackathon support](#hackathon-support).",
      "If you ran the mainnet check, you confirm by submitting that you ran it yourself, on your own service, at your own cost.",
      "Only projects whose owners ticked the showcase box appear on this page.",
    ],
    eligibility: [
      "The project should add something new. Say in your README what already exists, for example by looking at the [Stellar ecosystem database](https://github.com/lumenloop/stellar-ecosystem-db), and what you add.",
      "The project is built on Stellar and has an x402 route on Stellar. It may also use MPP.",
      "A team has 1 to 4 members. You can take part alone.",
      "The project must meet the submission requirements and the rules on this page, including the Wasit runs.",
    ],
    before: [
      {
        group: "All teams (Stellar testnet)",
        warning:
          "Use a key made only for testing, from an account that holds test funds and nothing else. Never use an address that holds a mainnet balance: a Stellar secret key is not tied to a network, so the same key also controls that address on mainnet. The full payment checks on testnet must only spend test funds from an account used for experiments.",
        items: [
          "You can start from the [hackathon starter](https://github.com/wasit-labs/hackathon-starter), a template repository: a small x402 seller on Stellar with the Wasit config (testnet and mainnet), the Wasit workflow and a step-by-step README. It was run on testnet and on mainnet on 2026-12-11 (11 passes each).",
          "A public GitHub repository with GitHub Actions turned on, and Node 22 or later on your machine.",
          "A testnet API key for the Built on Stellar x402 facilitator (OpenZeppelin Channels). It needs no login: `curl https://channels.openzeppelin.com/testnet/gen`. Keep it in your shell, never in a file in your repository.",
          "Two testnet accounts, each with test XLM and the USDC trustline: one that pays, which also holds test USDC, and one that receives (`payTo`). Stellar Lab can create and fund them: see [Resources](tab:resources).",
          "A `wasit.config.json` with your route, its request body and a `reject` case for X402-11, and a testnet environment for CI.",
        ],
      },
      {
        group: "To be considered among the 10 best builders (Stellar mainnet)",
        items: [
          "Sign the mainnet tester declaration. It is your written agreement to run the mainnet check on your own service, with your own key and funds. The form is linked here before the hackathon opens.",
          "A mainnet API key for the same facilitator, which needs a GitHub login at `https://channels.openzeppelin.com/gen`. The facilitator is `https://channels.openzeppelin.com/x402`. It sponsors the fees, so your service holds no Stellar secret key. Read on 2026-12-11 in [the Stellar docs](https://developers.stellar.org/docs/build/agentic-payments/x402/built-on-stellar).",
          "A mainnet Soroban RPC. Mainnet has no default RPC. Pick one from [the list of providers](https://developers.stellar.org/docs/data/apis/rpc/providers). Our own mainnet run of 2026-12-11 used `https://mainnet.sorobanrpc.com`.",
          "Two mainnet accounts with the USDC trustline and XLM for their minimum balance: a payer and a different receiving address (`payTo`). The payer holds at least the prices plus the highest price again ($0.02 at $0.01 a call) and at most $10 in USDC.",
          "A second environment in your config for mainnet, next to the testnet one, and a service that can advertise either network.",
        ],
      },
    ],
    rulesNotice:
      "The funds of the mainnet run are not paid or refunded by Wasit Labs. They come from your own account. For the Wasit part, what counts is that Wasit runs as it should, gives the output it is expected to give, and has what it needs to run: your configuration, your key and your RPC.",
    judging: [
      { name: "Idea", text: "The project shows a new and useful way to use paid requests between agents and services, and fills a gap in what exists on Stellar." },
      { name: "A working application", text: "The team built something that works from end to end: the service or agent, the payment, and the part a person or an agent uses." },
      { name: "Use of Stellar payments", text: "The project uses x402 or MPP on Stellar in the way its design needs." },
      { name: "Use of Wasit", text: "The Wasit checks were run as required, from the command line and in the CI workflow on testnet, and the team used what Wasit reported to improve the project. The mainnet run decides who is considered among the 10 best builders." },
      { name: "Interface", text: "The design is professional, modern and comfortable to use." },
      { name: "Easy to use", text: "A person can understand the project and run it without confusion." },
      { name: "Code quality and structure", text: "The code is clean, organized and follows good practice." },
    ],
    terms: [
      {
        title: "Participation",
        items: [
          "By taking part in the Mini Agent Hackathon you agree to these terms and to any further rules or guidance from the organizers. Not following them can lead to disqualification.",
          "The judges’ decision is final and will not be changed.",
        ],
      },
      {
        title: "Data privacy",
        items: [
          "The organizers can collect and use the personal information that participants provide for the hackathon. By taking part, participants agree to that collection and use for running the hackathon.",
        ],
      },
      {
        title: "Disqualification and termination",
        items: [
          "The organizers can disqualify a participant or a team that breaks these terms or takes part in unfair or unethical practices.",
          "The organizers can stop or cancel the hackathon at their discretion, with or without notice.",
        ],
      },
      {
        title: "Funds and risk",
        items: [
          "The mainnet run of Wasit, which a team does to be considered among the 10 best builders, pays real funds. Participants run it themselves, on their own service, with their own key and their own funds, and take the risk of doing so. Wasit Labs does not pay or refund these funds. The runs on Stellar testnet use test funds only.",
        ],
      },
      {
        title: "Liability and indemnity",
        items: [
          "The organizers are not liable for any loss, damage or injury that a participant suffers during the hackathon, including loss of funds.",
          "Participants agree to hold the organizers harmless from claims, losses or liability that arise from their taking part.",
        ],
      },
      {
        title: "Other notes",
        items: [
          "The organizers can change or update these terms at any time. Any change is published on this page with its date, and applies from then to all participants.",
        ],
      },
      {
        title: "Contact",
        items: [
          "If you have a question about these terms or the hackathon, contact the organizers in the [Wasit Labs Telegram group](https://t.me/wasitlabs).",
        ],
      },
    ],
    tracks: [
      {
        name: "Open innovation",
        description:
          "The only track. Build an agent or a service that pays or gets paid, and verify it with Wasit. Pick your own idea. Three themes to start from, which do not affect judging or prizes: paid agent services and APIs; agents that pay, with wallets, coordination and marketplaces; and trust and safety, such as spending caps, defenses against prompt injection, and ways to verify a payment. See [Ideas & Inspiration](tab:ideas) for more.",
      },
    ],
    winners: [],
    faq: [
      {
        q: "Do I have to use x402?",
        a: "Yes. Your project needs an x402 route on Stellar. Every team runs the 11 x402 checks on testnet, and the mainnet run to be considered among the 10 best builders is for x402 too: Wasit pays real USDC on mainnet only over x402.",
      },
      {
        q: "I want to build with MPP. What do I do?",
        a: "MPP is welcome on top of x402. Build with MPP, and keep one x402 route in the same service: it is required, and the mainnet check runs on it. Wasit checks your MPP endpoints on test networks only, from the command line and in CI. See [MPP on Stellar](https://developers.stellar.org/docs/build/agentic-payments/mpp) and [the MPP modes in Wasit](/docs/core/mpp-modes).",
      },
    ],
    ideas: [
      {
        group: "Start with Wasit",
        items: [
          { title: "A paid endpoint", text: "Put one small API route behind x402 so a client pays for each call, then run Wasit against it and keep the result." },
          { title: "An agent that pays", text: "A script or an agent that pays for one call to a paid endpoint and prints what it paid and what it got back." },
          { title: "A service that charges per request over MPP", text: "A service that bills an agent for each request over MPP, with one x402 route next to it and a check you can re-run." },
          { title: "A paid tool for agents", text: "A tool an agent can call that costs money per use, and a client that decides when it is worth paying." },
          { title: "A marketplace of paid endpoints", text: "Several services that sell to agents, and one agent that picks between them by price and result." },
        ],
      },
      {
        group: "Paid agent services and APIs",
        items: [
          { title: "Pay-per-token AI inference", text: "An inference endpoint that charges for what the model generates." },
          { title: "Pay-per-query search", text: "Search access that an agent pays for per query, instead of a monthly plan." },
          { title: "Financial market data", text: "Prices and market data sold per request." },
          { title: "Trading signals", text: "Signals an agent buys when it needs them." },
          { title: "Security vulnerability scanning", text: "A scan an agent pays for per target." },
          { title: "Web scraping and data collection", text: "Pages and datasets collected for an agent, paid per job." },
          { title: "Real-time news feeds and pay-per-article access", text: "News an agent pays for by the article or by the feed." },
          { title: "Blockchain indexing", text: "Indexed chain data sold per query." },
          { title: "Pay-per-second compute", text: "Compute billed by the second, settled over MPP sessions or x402." },
          { title: "IoT automation", text: "Devices or sensors an agent can pay to read or trigger." },
          { title: "Pay-per-move online games", text: "A game where each move is a small payment." },
        ],
      },
      {
        group: "Agent wallets, coordination and commerce",
        items: [
          { title: "Agent wallet integrations", text: "A wallet an agent can use safely, with limits on what it may spend." },
          { title: "Agent-to-agent communication and payments", text: "Agents that hire and pay each other for sub-tasks." },
          { title: "Agent marketplaces and service discovery", text: "A place where agents find paid services and compare them." },
          { title: "Rating, reputation and trust systems", text: "A way for agents to learn which services deliver what they charged for." },
        ],
      },
      {
        group: "Infrastructure and ecosystem tooling",
        items: [
          { title: "Bazaar-style discoverability for x402 services", text: "A listing where services publish what they sell and at what price." },
          { title: "A Stellar facilitator with discovery", text: "A facilitator that also lists the services it settles for." },
          { title: "Facilitator infrastructure that can move to mainnet later", text: "Build and test it on a test network first." },
        ],
      },
      {
        group: "Security and controls",
        items: [
          { title: "Prompt injection defenses", text: "A paid response is data, not an instruction: show how an agent keeps it that way." },
          { title: "Sandboxed execution", text: "Run the agent's tools in a sandbox that limits what a payment can reach." },
          { title: "Safety features for autonomous agents", text: "Spending caps, allow-lists of payees, and a clear record of each payment." },
        ],
      },
      {
        group: "Onchain finance and governance",
        items: [
          { title: "DeFi integrations", text: "An agent that pays for data or execution as part of a DeFi flow." },
          { title: "AI fund managers", text: "An agent that buys the information it needs to make a decision, and shows what it paid." },
          { title: "DAO and governance experiments", text: "Agents that pay to propose, research or vote." },
        ],
      },
      {
        group: "Real user pain points",
        items: [
          { title: "Pay per query instead of a monthly subscription", text: "Search or data access for agent workflows that is paid by use, so an agent does not need an account or an API key." },
        ],
      },
    ],
    inspiration: [
      {
        group: "What others built before",
        intro:
          "Look at what was built at Stellar’s earlier agents hackathon, Stellar Hacks: Agents (30 Mar to 13 Apr 2026), before you pick your idea. StellarLight lists 249 submissions with its 5 winners, taken from DoraHacks and refreshed daily, as of 2026-12-11.",
        links: [
          { label: "Stellar Hacks: Agents on StellarLight", href: "https://stellarlight.xyz/hackathons/stellar-agents-x402-stripe-mpp", note: "The submissions and the winners, with each project’s description and repository." },
          { label: "Stellar Hacks: Agents hackathon, on Lumenloop", href: "https://lumenloop.com/news/stellar-hacks-agents-hackathon", note: "An article about the event." },
          { label: "8 tips for the Stellar Hacks Agents hackathon", href: "https://lumenloop.com/news/8-tips-stellar-hacks-agents-hackathon", note: "Advice for building at an agents hackathon." },
        ],
      },
    ],
    resources: [
      {
        group: "Start here",
        intro: "Start with these resources to understand Wasit and how to use it during the hackathon.",
        links: [
          { label: "Wasit documentation", href: "/docs/overview/wasit", note: "What Wasit verifies and how a verification run works." },
          { label: "Command line guide", href: "/docs/cli/overview", note: "Run Wasit from your terminal." },
          { label: "MCP server guide", href: "/docs/mcp/overview", note: "Let an AI agent run Wasit." },
          { label: "Hackathon starter", href: "https://github.com/wasit-labs/hackathon-starter", note: "A template repository: an x402 seller on Stellar with the Wasit config for testnet and mainnet, the Wasit workflow and a step-by-step README." },
        ],
      },
      {
        group: "x402 on Stellar",
        intro:
          "x402 is a pay-per-request protocol: a client calls a paid endpoint, gets a 402 answer, signs a Soroban authorization entry and retries with the payment. The links below follow the resources page of Stellar's Agents on Stellar hackathon, as read on 2026-12-10. A wallet needs to support auth-entry signing to pay over x402; check each wallet's own page for the current state.",
        links: [
          { label: "x402 on Stellar", href: "https://developers.stellar.org/docs/build/agentic-payments/x402", note: "Stellar's documentation for x402." },
          { label: "x402 quickstart guide", href: "https://developers.stellar.org/docs/build/agentic-payments/x402/quickstart-guide", note: "Set up an x402 server and client, make a wallet in Stellar Lab and fund it with test XLM and USDC." },
          { label: "Built on Stellar x402 facilitator", href: "https://developers.stellar.org/docs/build/agentic-payments/x402/built-on-stellar", note: "The facilitator that processes x402 payments on Stellar, powered by OpenZeppelin Relayer. It serves testnet and mainnet; a mainnet key needs a GitHub login (read on 2026-12-11)." },
          { label: "x402 demo on Stellar", href: "https://stellar.org/x402-demo", note: "A live demo of the payment flow." },
          { label: "x402 facilitator supported networks", href: "https://www.x402.org/facilitator/supported", note: "Networks the x402.org facilitator supports. For Stellar it lists testnet only (read on 2026-12-11)." },
          { label: "OpenZeppelin x402 facilitator plugin", href: "https://github.com/OpenZeppelin/relayer-plugin-x402-facilitator", note: "Run your own facilitator through the OpenZeppelin Relayer (/verify, /settle, /supported)." },
          { label: "OpenZeppelin x402 facilitator guide", href: "https://docs.openzeppelin.com/relayer/1.4.x/guides/stellar-x402-facilitator-guide", note: "The guide for the plugin above." },
          { label: "stellar/x402-stellar", href: "https://github.com/stellar/x402-stellar", note: "The monorepo: facilitator service, a simple paywall demo and channel account setup." },
          { label: "x402-stellar on npm", href: "https://www.npmjs.com/package/x402-stellar", note: "A community package for adding x402 payments to a Stellar app, last published in December 2025." },
          { label: "coinbase/x402", href: "https://github.com/coinbase/x402", note: "The x402 protocol repository." },
          { label: "x402 starter template with browser wallet", href: "https://github.com/ElliotFriend/x402/tree/stellar-browser-wallet-example/examples/typescript/fullstack/browser-wallet-example", note: "A scaffold with browser wallet support for paid services." },
          { label: "x402 community demo", href: "https://github.com/jamesbachini/x402-Stellar-Demo", note: "A minimal local demo: a payer client, a protected Express server and a local facilitator." },
          { label: "1-shot Stellar x402 app", href: "https://github.com/oceans404/1-shot-stellar/tree/main/x402-app", note: "A video paywall example with a guide." },
          { label: "Stellar Observatory", href: "https://github.com/elliotfriend/stellar-observatory", note: "Space weather over x402, on testnet and mainnet, with an MCP server." },
          { label: "Stellar sponsored agent account", href: "https://github.com/oceans404/stellar-sponsored-agent-account", note: "Gives an agent a Stellar USDC wallet without XLM first, using account sponsorship." },
          { label: "Economic load balancer", href: "https://github.com/marcelosalloum/x402/tree/x402-hackathon", note: "A router that picks the cheapest network for an agent's micropayments." },
          { label: "x402 MCP for Stellar", href: "https://github.com/jamesbachini/x402-mcp-stellar", note: "A demo MCP server that lets an agent pay for x402 services." },
        ],
      },
      {
        group: "MPP on Stellar",
        intro: "MPP supports a charge per request (the Charge intent) and high-frequency payments over payment channels (the Session intent).",
        links: [
          { label: "MPP on Stellar", href: "https://developers.stellar.org/docs/build/agentic-payments/mpp", note: "An overview of both intents on Stellar." },
          { label: "MPP charge guide", href: "https://developers.stellar.org/docs/build/agentic-payments/mpp/charge-guide", note: "One-off per-request payments." },
          { label: "MPP session guide", href: "https://developers.stellar.org/docs/build/agentic-payments/mpp/channel-guide", note: "High-frequency off-chain payments over a payment channel." },
          { label: "MPP demo", href: "https://mpp.stellar.buzz", note: "A live demo on Stellar testnet." },
          { label: "stellar/stellar-mpp-sdk", href: "https://github.com/stellar/stellar-mpp-sdk", note: "The MPP SDK: source, examples and integration tests." },
          { label: "@stellar/mpp on npm", href: "https://www.npmjs.com/package/@stellar/mpp", note: "Install it alongside mppx and @stellar/stellar-sdk." },
          { label: "mppx on npm", href: "https://www.npmjs.com/package/mppx", note: "The core MPP framework library." },
          { label: "one-way-channel contract", href: "https://github.com/stellar-experimental/one-way-channel", note: "The Soroban contract behind the Session intent." },
          { label: "stripe-samples/machine-payments", href: "https://github.com/stripe-samples/machine-payments", note: "A reference implementation for machine-to-machine payments." },
        ],
      },
      {
        group: "Protocol references",
        links: [
          { label: "x402 protocol", href: "https://www.x402.org/", note: "The x402 specification." },
          { label: "Coinbase x402 docs", href: "https://docs.cdp.coinbase.com/x402/docs/welcome", note: "Coinbase's documentation for x402." },
          { label: "MPP protocol spec", href: "https://mpp.dev", note: "The MPP specification." },
          { label: "Stripe machine payments", href: "https://stripe.com/blog/machine-payments-protocol", note: "Stripe's announcement of machine payments." },
          { label: "Stripe MPP docs", href: "https://docs.stripe.com/payments/machine", note: "Stripe's documentation for machine payments." },
          { label: "Stripe MPP quickstart", href: "https://docs.stripe.com/payments/machine/mpp/quickstart", note: "Get started with machine payments." },
        ],
      },
      {
        group: "Stellar developer tools",
        intro: "Explore the Stellar network and its developer tools.",
        links: [
          { label: "Stellar developer docs", href: "https://developers.stellar.org/docs", note: "Concepts, APIs, smart contracts and guides." },
          { label: "SDKs", href: "https://developers.stellar.org/docs/tools/sdks", note: "Libraries to talk to the network in your language." },
          { label: "Stellar CLI", href: "https://developers.stellar.org/docs/tools/cli", note: "Build, deploy and call smart contracts from the command line." },
          { label: "Stellar Lab", href: "https://developers.stellar.org/docs/tools/lab", note: "Make and fund test accounts and try the APIs in the browser." },
          { label: "Quickstart", href: "https://developers.stellar.org/docs/tools/quickstart", note: "A local Stellar network in Docker." },
          { label: "Stellar Wallets Kit", href: "https://stellarwalletskit.dev/", note: "Wallet connections for Stellar apps." },
          { label: "Scaffold Stellar", href: "https://scaffoldstellar.org", note: "A CLI for the full smart contract app lifecycle." },
          { label: "llms.txt", href: "https://developers.stellar.org/llms.txt", note: "A machine-readable digest of the Stellar docs, for an LLM." },
          { label: "stellar.org", href: "https://stellar.org", note: "Learn more about the Stellar network." },
        ],
      },
      {
        group: "Stellar building blocks",
        intro: "How authorization and accounts work, which matters when an agent signs a payment.",
        links: [
          { label: "Contract accounts", href: "https://developers.stellar.org/docs/build/guides/contract-accounts", note: "How contract accounts work, useful for facilitator patterns and spending policies." },
          { label: "Contract authorization", href: "https://developers.stellar.org/docs/learn/fundamentals/contract-development/authorization", note: "Soroban's authorization model: what signing an auth entry means." },
          { label: "Signing Soroban invocations", href: "https://developers.stellar.org/docs/build/guides/transactions/signing-soroban-invocations", note: "Auth-entry and transaction signing, relevant to both x402 and MPP." },
          { label: "Smart Account Kit", href: "https://github.com/kalepail/smart-account-kit", note: "A TypeScript SDK for passkey smart wallets on Soroban." },
          { label: "OpenZeppelin on Stellar", href: "https://www.openzeppelin.com/networks/stellar", note: "Contracts library, Contracts Wizard, MCP server and Relayer for Stellar." },
        ],
      },
      {
        group: "Stellar MCP and AI tooling",
        intro: "Tools and integrations for building with AI agents.",
        links: [
          { label: "Stellar Raven", href: "https://raven.stellar.org/", note: "Stellar's MCP server for AI agents." },
          { label: "Raven documentation", href: "https://raven.stellar.org/docs", note: "Learn how to connect Raven to your agent." },
          { label: "Raven source code", href: "https://github.com/stellar-experimental/stellar-raven", note: "Explore the implementation on GitHub." },
          { label: "Building with AI", href: "https://developers.stellar.org/docs/build/building-with-ai", note: "Stellar's guide to AI-assisted development." },
          { label: "Stellar dev skill", href: "https://github.com/stellar/stellar-dev-skill", note: "An AI skill for Soroban, SDKs, RPC, wallets, passkeys and security patterns." },
          { label: "OpenZeppelin skills", href: "https://github.com/OpenZeppelin/openzeppelin-skills", note: "Claude Code skills for contract development, with an MCP server." },
          { label: "Stellar MCP server", href: "https://github.com/kalepail/stellar-mcp-server", note: "Wallet, token and contract tools for AI clients." },
          { label: "XDR MCP", href: "https://github.com/stellar-experimental/mcp-stellar-xdr", note: "Decodes and encodes Stellar XDR to and from JSON for agents." },
          { label: "Free AI setup guide", href: "https://github.com/kaankacar/stellar-ai-guide-mx/blob/main/Free_AI_Setup.md", note: "Local models, free cloud APIs and GPU rental for building without a paid model." },
        ],
      },
      {
        group: "Community and prior art",
        intro: "Look at what exists before you build from scratch.",
        links: [
          { label: "Stellar ecosystem database", href: "https://github.com/lumenloop/stellar-ecosystem-db", note: "Stellar projects with categories, contracts and GitHub links." },
          { label: "Stellar ecosystem resources", href: "https://github.com/stellar/ecosystem-resources/", note: "Workshop material and reference guides for Soroban, wallets and tokens." },
        ],
      },
      {
        group: "Wasit tools and references",
        intro: "Resources for understanding, using, and contributing to Wasit.",
        links: [
          { label: "Security policy", href: "/docs/security/overview", note: "How keys are handled and which services you may test." },
          { label: "Changelog", href: "/changelog", note: "Explore changes and improvements across Wasit releases." },
          { label: "Wasit on GitHub", href: "https://github.com/wasit-labs/wasit", note: "Source code, issues, and contributions." },
          { label: "@wasit-dev/cli on npm", href: "https://www.npmjs.com/package/@wasit-dev/cli", note: "Explore the Wasit command line package." },
        ],
      },
    ],
    reportUrl: "https://github.com/wasit-labs/wasit/issues/new?template=hackathon-report.yml",
    formUrl: null,
    showcase: [],
    listed: true,
  },
]

/** What the site shows: the events the owner has listed. */
export const HACKATHONS: Hackathon[] = ALL_HACKATHONS.filter((h) => h.listed)

export type HackathonStatus = "live" | "upcoming" | "ended"

export const STATUS_LABEL: Record<HackathonStatus, string> = {
  live: "Live",
  upcoming: "Coming soon",
  ended: "Ended",
}

const DAY = 86_400_000
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/

/**
 * Live between its two dates, coming soon before, ended after. The end date
 * counts through its whole day. With no dates (or an unreadable one) it is
 * "coming soon".
 */
export function hackathonStatus(
  h: Pick<Hackathon, "starts" | "ends">,
  now: number,
): HackathonStatus {
  if (!h.starts || !h.ends) return "upcoming"
  const start = Date.parse(h.starts)
  let end = Date.parse(h.ends)
  if (Number.isNaN(start) || Number.isNaN(end)) return "upcoming"
  if (DATE_ONLY.test(h.ends)) end += DAY
  if (now < start) return "upcoming"
  if (now >= end) return "ended"
  return "live"
}

/** The status as of when the page is built; the browser recomputes it from its own clock (hooks/use-now.ts). */
export function statusAtBuild(h: Pick<Hackathon, "starts" | "ends">): HackathonStatus {
  return hackathonStatus(h, Date.now())
}

const DATE_FMT: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }
const TIME_FMT: Intl.DateTimeFormatOptions = { ...DATE_FMT, hour: "2-digit", minute: "2-digit", hour12: false }

/** All dates and times on the site are UTC: the hackathon is international. */
export function formatDateRange(starts: string | null, ends: string | null): string {
  if (!starts || !ends) return "Dates to be announced"
  const fmt = (v: string) => new Date(v).toLocaleDateString("en-GB", DATE_FMT)
  return `${fmt(starts)} to ${fmt(ends)}`
}

/**
 * The timeline with the time of day, in UTC, for the facts panel. With no dates, or with dates that carry no time, it
 * falls back to the date range alone.
 */
export function formatTimeline(starts: string | null, ends: string | null): string {
  if (!starts || !ends || DATE_ONLY.test(starts) || DATE_ONLY.test(ends)) return formatDateRange(starts, ends)
  const fmt = (v: string) => new Date(v).toLocaleString("en-GB", TIME_FMT)
  return `${fmt(starts)} to ${fmt(ends)} UTC`
}

/** One moment as "21 Dec 2026, 00:00 UTC". A date with no time ("2026-12-26") is a whole day and is shown as a date only. */
export function formatMoment(value: string | null): string {
  if (!value) return "To be announced"
  if (DATE_ONLY.test(value)) return new Date(value).toLocaleDateString("en-GB", DATE_FMT)
  return `${new Date(value).toLocaleString("en-GB", TIME_FMT)} UTC`
}

export function findHackathon(slug: string): Hackathon | undefined {
  return HACKATHONS.find((h) => h.slug === slug)
}

/** Returns the URL if it is a plain https URL, otherwise null. */
export function safeHttpsUrl(value: string | undefined): string | null {
  if (!value) return null
  try {
    const url = new URL(value)
    return url.protocol === "https:" ? url.toString() : null
  } catch {
    return null
  }
}

/** Stellar testnet explorer link for a transaction hash, or null if it is not 64 hex characters. */
export function stellarTestnetTxUrl(hash: string | undefined): string | null {
  return hash && /^[0-9a-fA-F]{64}$/.test(hash) ? `https://stellar.expert/explorer/testnet/tx/${hash}` : null
}

/** A GitHub username as GitHub allows it: letters, digits and single hyphens, up to 39 characters. */
export function githubProfileUrl(user: string): string | null {
  return /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/.test(user) ? `https://github.com/${user}` : null
}
