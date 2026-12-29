/**
 * Content of the page /community/workshop-build-a-mini-agent.
 *
 * It follows the RiseIn pages of the program (section 9 of the rundown), edited by hand and
 * reviewed by Najmi before it is merged. The page renders only what this file holds.
 * Text supports `code` and **bold**; links come only from the typed lists below, never from text.
 *
 * Sign-up and submission both happen on RiseIn, not on this site: `RISEIN_URL` is the one link for
 * both. While it is null the buttons say "opens soon" and nothing links anywhere.
 */

import { GITHUB_URL, TELEGRAM_URL, X_URL } from "./social"

export const WORKSHOP_SLUG = "workshop-build-a-mini-agent"

/** The RiseIn program page. null until the owner has the link; the buttons then stay disabled. */
export const RISEIN_URL: string | null = "https://www.risein.com/programs/wasit-mini-agent?ref=najmiimut"

export const REPORT_FORM_URL = "https://github.com/wasit-labs/wasit/issues/new?template=hackathon-report.yml"
export const STARTER_URL = "https://github.com/wasit-labs/wasit-starter"
export const STARTER_GUIDE_URL = "https://github.com/wasit-labs/wasit-starter#readme"
export const STELLAR_INDONESIA_X_URL = "https://x.com/Indo_Stellar"

export type Link = { label: string; href: string; note?: string }
export type Block =
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  /** Numbered steps with a bold title and a text under it. */
  | { t: "steps"; items: { title: string; text: string }[] }
  /** A dated timeline: the date and time in bold, the text under it. */
  | { t: "days"; items: { when: string; title: string; text: string; lines?: string[] }[] }
  | { t: "links"; items: Link[] }
  | { t: "faq"; items: { q: string; a: string }[] }
  | { t: "notice"; text: string }
  /** Cards of the submitted projects: the best builders only, or all of them. Data: workshop-projects.ts. */
  | { t: "projects"; bestOnly: boolean }
  /** A small heading inside a section. */
  | { t: "h"; text: string }

export type Section = { id: string; title: string; blocks: Block[]; /** A picture shown at the top of the section. */ image?: { src: string; alt: string } }
/** A wide tab has no outline and no section boxes: its blocks use the whole width. */
export type Tab = { id: string; label: string; wide?: boolean; sections: Section[] }

export const WORKSHOP_FACTS = {
  name: "Workshop and Build a Mini Agent",
  tagline: "Learn, build, and run a mini agent powered by x402 on Stellar together with Wasit.",
  summary:
    "A short online sprint for builders who want to get hands-on with AI agents that can pay and get paid, and prove that the payment really worked.",
  host: "Wasit Labs",
  place: "Online",
  /** Used to work out upcoming or past: the last day of the program. */
  lastDay: "2026-12-29",
  /** The workshop starts the program: Dec 21, 19.00 WITA (11.00 UTC). */
  liveFrom: "2026-12-21T19:00:00+08:00",
  /** The program is closed: the end of Dec 29 WITA. */
  endsAt: "2026-12-30T00:00:00+08:00",
  dateLabel: "Dec 21–29, 2026",
  /** As on the RiseIn page of the program (checked 2026-12-16). */
  startDate: "Dec 21, 2026 (Monday)",
  endDate: "Dec 30, 2026 (Wednesday)",
  registrationCloses: "Dec 22, 2026",
  format: "Virtual",
  /** What a submission must contain, as in the Submission section. */
  submission: [
    { label: "GitHub repository link", need: "Required" },
    { label: "UX session link", need: "Required" },
    { label: "Wasit report issue link", need: "Required" },
    { label: "Demo video", need: "Optional" },
  ],
  prize: "Rp 2,500,000 (for up to 10 best builders)",
  platform: "Wasit Labs · RiseIn · Google Meet",
  tech: ["x402", "Stellar", "Wasit"],
} as const

export const WORKSHOP_TABS: Tab[] = [
  {
    id: "overview",
    label: "Overview",
    sections: [
      {
        id: "about",
        title: "About the program",
        blocks: [
          {
            t: "p",
            text: "Join us for **Workshop and Build a Mini Agent**, an online program by Wasit Labs. It is for builders who want to make AI agents that pay and get paid on Stellar, and prove the payment landed on-chain.",
          },
          {
            t: "p",
            text: "You do not need to have built an agent before. You learn the basics, build your own mini agent, and test it with Wasit.",
          },
          {
            t: "p",
            text: "**What you build.** The paid service, the seller side: a small API with one paid route that an agent pays per request through x402. Wasit plays the paying agent. It calls your route and checks on the chain that the payment landed. You do not need to build a front end.",
          },
          { t: "p", text: "Join from the device you usually build on, so you can follow along during the hands-on session." },
          { t: "h", text: "Event details" },
          {
            t: "ul",
            items: [
              "**Venue:** Online, via Google Meet and GitHub.",
              "**Time:** 21 December, 19.00 WITA / 11.00 UTC (workshop), followed by a 3-day build from 22 to 24 December.",
            ],
          },
          { t: "h", text: "Who can join?" },
          { t: "p", text: "If you:" },
          {
            t: "ul",
            items: [
              "know Stellar basics (wallets, assets, testnet) but haven't built an agent yet",
              "want hands-on Web3 experience instead of tutorials",
              "are curious how x402 lets APIs get paid per request",
              "enjoy learning by building real things.",
            ],
          },
          { t: "p", text: "You take part alone: one builder, one project." },
          { t: "h", text: "What you gain" },
          {
            t: "ul",
            items: [
              "Learn how agents, x402 and Stellar work together in a live workshop.",
              "Build your own mini agent or paid service from a ready starter.",
              "Test your project with Wasit, from your terminal and in CI.",
              "Run a paid check on Stellar mainnet, with funds from Wasit Labs (best builders only).",
            ],
          },
          { t: "h", text: "Best builder reward" },
          {
            t: "p",
            text: "Up to 10 best builders will receive Rp 250,000 each, claimable after completing the paid mainnet run and getting final feedback approved. Best builders are also given priority for follow-up conversations with Wasit Labs. Priority means we look at you first. It is not a promise, and an invitation is not guaranteed.",
          },
        ],
      },
      {
        id: "program-structure",
        title: "Program structure",
        blocks: [
          {
            t: "days",
            items: [
              {
                when: "Dec 21 · 19.00 WITA / 11.00 UTC",
                title: "Workshop",
                text: "About two hours. Introduction to Stellar, AI agents and x402, an introduction to Wasit, hands-on practice, and the mini agent assignment.",
                lines: ["Learn: Stellar, x402, how Wasit checks a payment.", "Build: run Wasit on the starter.", "Ship: your first Wasit run."],
              },
              {
                when: "Dec 22–24 · starts Dec 22, 10.00 WITA / 02.00 UTC",
                title: "Build a Mini Agent",
                text: "Everyone starts at the same time. Build an agent or a paid service that gets paid over x402 on Stellar, and check it with Wasit from your terminal and in CI. The Wasit Labs team checks progress in the Telegram group, reminds you of the deadline, and keeps a list of who is working on a project.",
                lines: [
                  "Learn: replace the starter's route with your own idea.",
                  "Build: make your service pass the checks on testnet, and run Wasit in CI.",
                  "Mentor: ask for help in the Telegram group.",
                  "Ship: final submission by Dec 24, 23.59 WITA / 15.59 UTC (repository, UX session and report issue).",
                ],
              },
              {
                when: "Dec 25",
                title: "Review and announcement of the best builders",
                text: "The Wasit Labs team reviews the submissions. Up to 10 best builders are announced on the official Wasit Labs Telegram group and the official Wasit Labs account on X.",
              },
              {
                when: "Dec 26",
                title: "Feedback day",
                text: "Everyone sends feedback through the GitHub report issue. Best builders prepare for the paid run.",
              },
              {
                when: "Dec 27 · 10.00 WITA / 02.00 UTC",
                title: "Paid mainnet run meet",
                text: "The Wasit Labs team runs the paid mainnet check on its own service first. Then each best builder runs it on their own service, live in the meeting with screen share, or on their own before Dec 28, 23.59 WITA / 15.59 UTC.",
              },
              { when: "Dec 28 · 23.59 WITA / 15.59 UTC", title: "Paid run deadline", text: "Last moment to add the paid run to your report issue." },
              { when: "Dec 29", title: "Final report", text: "The Wasit Labs team summarizes the event in a report." },
            ],
          },
        ],
      },
      {
        id: "how-to-take-part",
        title: "How to take part",
        blocks: [
          {
            t: "steps",
            items: [
              {
                title: "Register on RiseIn",
                text: "Sign up for the program on RiseIn. The pages, the tasks and the submission all live there. This site only explains the program.",
              },
              {
                title: "Join the Wasit Labs Telegram group",
                text: "Reminders, progress check-ins and the announcement of the best builders are posted there. Join before the workshop starts.",
              },
              {
                title: "Join the workshop on Dec 21",
                text: "19.00 WITA / 11.00 UTC, online on Google Meet, about two hours.",
              },
              {
                title: "Build your mini agent on Dec 22–24",
                text: "Start from the starter repository, follow the step-by-step guide, and run Wasit on testnet, on read-only mainnet and in CI.",
              },
              {
                title: "Open your report issue, then submit on RiseIn",
                text: "Open one report issue in the Wasit repository, then submit three links in the task \"Submit Your Final Project\" on RiseIn by Dec 24, 23.59 WITA / 15.59 UTC: your repository, your UX session and your report issue.",
              },
              {
                title: "Best builders: the paid mainnet run",
                text: "If you are announced as one of the best builders on Dec 25, you run one paid check on Stellar mainnet on Dec 27–28, add the results to your report issue, and paste the issue link in the task \"Paid Mainnet Run\".",
              },
            ],
          },
        ],
      },
      {
        id: "join-and-follow",
        title: "Join and follow us",
        blocks: [
          {
            t: "links",
            items: [
              { label: "Join the Wasit Labs Telegram group", href: TELEGRAM_URL, note: "Reminders and progress check-ins during the build days, help when you are stuck, and the announcement of the best builders on Dec 25." },
              { label: "Follow Wasit Labs on X", href: X_URL, note: "Updates and progress from Wasit Labs." },
              { label: "Follow Stellar Indonesia on X", href: STELLAR_INDONESIA_X_URL, note: "News, events and learning resources from the Stellar community in Indonesia." },
              { label: "Follow Wasit on GitHub", href: GITHUB_URL, note: "Star the repository to follow new releases of Wasit. Your report issue will also live here." },
            ],
          },
          {
            t: "p",
            text: "Following is not part of how the best builders are chosen. There is nothing to submit.",
          },
        ],
      },
    ],
  },
  {
    id: "build",
    label: "Build",
    sections: [
      {
        id: "builder-resources",
        title: "Builder resources",
        blocks: [
          { t: "h", text: "Getting started" },
          {
            t: "links",
            items: [
              { label: "Wasit starter repository", href: STARTER_URL, note: "The template you start from. Your copy has the Wasit config and a GitHub workflow already in place." },
              { label: "Wasit on GitHub", href: GITHUB_URL, note: "The source code and README of Wasit, with the commands and the list of checks." },
              { label: "Wasit guides", href: "https://www.usewasit.dev/docs", note: "Guides for installing Wasit, writing the config, running the checks and reading the results." },
            ],
          },
          { t: "h", text: "Stellar tools" },
          {
            t: "links",
            items: [
              { label: "Stellar x402 docs", href: "https://developers.stellar.org/docs/build/agentic-payments/x402", note: "Stellar's guide to x402: how a paid API asks for payment and how a client pays." },
              { label: "Stellar Lab", href: "https://lab.stellar.org", note: "Creates a testnet account, funds it with Friendbot and adds a USDC trustline. Your agent needs this to pay on testnet." },
              { label: "Test USDC faucet (Circle)", href: "https://faucet.circle.com", note: "Free test USDC for Stellar testnet, with no real value. Use it to fund your agent's payer account." },
            ],
          },
          { t: "h", text: "Help" },
          {
            t: "links",
            items: [
              { label: "Wasit Labs Telegram", href: TELEGRAM_URL, note: "Ask here when you are stuck. The Wasit Labs team posts reminders and updates here too." },
            ],
          },
        ],
      },
      {
        id: "step-by-step",
        title: "Build your mini agent",
        blocks: [
          {
            t: "p",
            text: "**What you are building.** A small service that gets paid over x402 on Stellar: one paid route that does something useful. The starter has one route, `POST /paid`, at $0.01 a call. You replace it with your own idea.",
          },
          {
            t: "p",
            text: "**Who pays your service.** Wasit plays the paying agent: it calls your paid route, pays, and checks the settlement on the chain. So you build the service, not the agent. A front end is optional: if you add one, it is fine, but Wasit checks your paid route and the payment, not your screens. Keep every key on the server, never in a front end.",
          },
          {
            t: "p",
            text: "The full step-by-step guide, with every command, lives in the starter repository on GitHub, next to the code. Follow it from top to bottom.",
          },
          {
            t: "links",
            items: [
              { label: "Open the step-by-step guide on GitHub", href: STARTER_GUIDE_URL, note: "The starter's README: your first run, the checks on testnet and mainnet, CI, and what to do when something fails." },
            ],
          },
          { t: "h", text: "What you will do" },
          { t: "p", text: "The step numbers are the same as in the guide." },
          {
            t: "ul",
            items: [
              "**Step 1.** Make your copy of the starter template.",
              "**Step 2.** Put your receiving address in the config.",
              "**Step 3.** Run the free checks. Your first green result.",
              "**Step 4.** Run the payment checks on testnet.",
              "**Step 5.** Run Wasit in CI.",
              "**Step 6.** Run the free checks on Stellar mainnet. This is required for the workshop, and it costs nothing.",
              "**Step 7.** The paid checks on mainnet: only for the best builders, on Dec 27–28.",
              "**Make it yours** (the build days): replace the paid route in `src/routes.mjs` with your own idea and keep the price low. Update the endpoint and the reject case in `wasit.config.json`, so that X402-11 can run. Then run Steps 3 and 4 again until they pass.",
              "**Then:** write your README in English, open your report issue, and submit the three links on RiseIn.",
            ],
          },
          { t: "h", text: "Ideas for your paid route" },
          {
            t: "p",
            text: "These are only examples, small on purpose. Pick one, or bring your own. Each is one paid route that an agent calls and pays for.",
          },
          {
            t: "ul",
            items: [
              "**Current weather.** The agent pays $0.01 to learn the temperature in a city.",
              "**Coin price.** The agent pays to get the latest price of one coin.",
              "**One-sentence translation.** The agent pays to translate one sentence.",
              "**Word check.** The agent pays to check a word or a short text.",
              "**Tip:** you can return fixed sample data. You do not need an outside service, and no extra API key is needed.",
            ],
          },
          {
            t: "links",
            items: [
              { label: "See past agent projects on StellarLight", href: "https://stellarlight.xyz/hackathons/stellar-agents-x402-stripe-mpp", note: "The projects from the Stellar Hacks: Agents hackathon. Use them for inspiration. Your build is still one paid route that Wasit can check." },
            ],
          },
          { t: "h", text: "Before you start" },
          {
            t: "ul",
            items: [
              "Node 22 or later, and git.",
              "A GitHub account, with GitHub Actions turned on in your repository.",
              "Two Stellar testnet accounts (one that pays, one that receives) and a facilitator API key for testnet and one for mainnet. The guide shows how to make each of them.",
            ],
          },
          { t: "h", text: "For best builders only: the paid mainnet check" },
          {
            t: "p",
            text: "Details are shared at the announcement. Before the run, post this comment on your report issue: \"I agree to be a mainnet tester: I run Wasit's paid check on my own service, with my own key, using the funds the Wasit Labs team sends.\" In short: you need two mainnet accounts made for this run, a mainnet API key for the facilitator, the Wasit Labs team sends the small amount they need, and Wasit signs at most $1 a payment and $5 a run.",
          },
          {
            t: "notice",
            text: "Use a key made only for this. Never use an account that holds other funds, because a Stellar secret key is not tied to a network. Never paste a key in a file in your repository, a chat or a screen recording.",
          },
        ],
      },
    ],
  },
  {
    id: "submit",
    label: "Submit",
    sections: [
      {
        id: "submission",
        title: "Submission",
        blocks: [
          {
            t: "p",
            text: "You submit three links, and all three are required: your repository, your UX session and your Wasit report issue. Make them clear, because they are what we read.",
          },
          {
            t: "notice",
            text: "Deadline: Dec 24, 2026, 23.59 WITA / 15.59 UTC. Submit the three links in the RiseIn task \"Submit Your Final Project\". The report issue also holds the details: your CI runs and the output of your terminal runs.",
          },
          { t: "h", text: "1. Repository link" },
          {
            t: "ul",
            items: [
              "A public GitHub repository with the full source code of your project.",
              "A README written in English. It explains what you built, how to run it, how Wasit is set up in it, and what you built during the build days. Work that existed before Dec 22 does not count.",
              "The Wasit config (`wasit.config.json`) and the Wasit workflow in `.github/workflows`.",
              "No key, secret or `.env` file. Never commit a key.",
            ],
          },
          { t: "h", text: "2. UX session link" },
          {
            t: "p",
            text: "A link to a recording or written notes of your own session using Wasit, from the first run to the result. Show the commands and the output. The link must open without a login, and no key may be on screen.",
          },
          { t: "h", text: "3. Wasit report issue link" },
          {
            t: "ul",
            items: [
              "Open an issue in the Wasit repository with the report template, before you submit.",
              "Write it in English.",
              "Say what passed, what failed or was skipped, and anything that surprised you.",
              "Back it with evidence: command output and, where there is one, the transaction link.",
              "Include the links of three CI runs in your repository: a pull request with the Wasit (testnet) check, the payment checks on testnet (on a push to main or by hand), and the read-only checks on Stellar mainnet.",
              "Include the output of the read-only checks on Stellar mainnet (X402-01 to X402-05) from your terminal.",
            ],
          },
          { t: "p", text: "Optional: a short demo video that shows your project running and Wasit running against it, and a pitch that explains the problem, what you built and what comes next." },
          {
            t: "links",
            items: [{ label: "Open the report template", href: REPORT_FORM_URL }],
          },
          { t: "h", text: "Before you press submit, check" },
          {
            t: "ul",
            items: [
              "The repository is public and the README is in English.",
              "The report issue is open, in English, and complete.",
              "Your UX session link opens without a login and shows no key.",
              "Your own service passes the read-only checks on Stellar mainnet (X402-01 to X402-05).",
              "Your report issue holds the three CI runs and the terminal output, and all three links (repository, UX session, report issue) are in the task on RiseIn.",
            ],
          },
          {
            t: "p",
            text: "If a submission is incomplete, we comment on your report issue and you correct it there until the deadline. The best builders add their paid mainnet run (Dec 27–28) to the same report issue as comments, and paste the issue link in the task \"Paid Mainnet Run\".",
          },
          { t: "h", text: "Your tasks on RiseIn" },
          {
            t: "steps",
            items: [
              {
                title: "Submit Your Final Project",
                text: "Three links, all required: your repository, your UX session and your Wasit report issue. Everyone. The Wasit Labs team approves each submission by hand after checking the issue.",
              },
              {
                title: "Final Feedback Form",
                text: "RiseIn's own feedback form about the program, after Dec 26. Everyone. Feedback about Wasit itself goes in your report issue on GitHub.",
              },
              {
                title: "Paid Mainnet Run",
                text: "One field: the same report issue link, with your agreement comment before the run and your results comment after it. Optional, for the best builders only, and required for a best builder to claim the reward. Deadline Dec 28, 23.59 WITA / 15.59 UTC.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rewards",
    label: "Rewards and judging",
    sections: [
      {
        id: "rewards",
        title: "Rewards",
        image: { src: "/community/workshop-rewards-wide.jpg", alt: "Prize pool up to Rp 2,500,000" },
        blocks: [
          {
            t: "p",
            text: "A total of **Rp 2,500,000**, shared among up to 10 best builders: **Rp 250,000 per builder**. Taking part is solo, so each prize goes to one person.",
          },
          { t: "h", text: "How a reward is claimed" },
          {
            t: "ol",
            items: [
              "Your project is chosen as one of the best builders (see Judging criteria). The best builders are announced on the official Wasit Labs Telegram group and X account.",
              "You post the mainnet tester agreement as a comment on your report issue, then run the paid mainnet check on your own service (Dec 27–28), post the results with the transaction link as a comment on the same issue, and paste the issue link in the task \"Paid Mainnet Run\".",
              "The Wasit Labs team approves your final feedback in the report issue. We check that it is complete and backed by evidence. We do not check whether it is positive, and critical feedback is welcome. You have up to two correction rounds.",
            ],
          },
          {
            t: "p",
            text: "The funds for the paid check are sent by the Wasit Labs team. Each transfer is agreed with you first, and your key always stays with you.",
          },
          {
            t: "p",
            text: "The 10 best builders are also given priority when we consider who to invite to follow-up conversations about next steps. Priority means we look at you first. It is not a promise, and an invitation is not guaranteed.",
          },
        ],
      },
      {
        id: "judging-criteria",
        title: "Judging criteria",
        blocks: [
          {
            t: "p",
            text: "Wasit is the entry requirement. A project must meet the Wasit standard before the rest of it is judged. The Wasit Labs team chooses up to 10 best builders in two steps. What runs counts for more than what is claimed, and anything that cannot be confirmed counts as not done.",
          },
          { t: "h", text: "Step 1. The Wasit standard (pass or not yet)" },
          {
            t: "p",
            text: "To be considered, your project must meet all of these. They are the standard Wasit checks, and they are pass or not yet, with no points.",
          },
          {
            t: "ul",
            items: [
              "**Read-only checks on mainnet.** Your own service passes X402-01 to X402-05 on Stellar mainnet, from your terminal and from your CI workflow. These checks pay nothing and need no key.",
              "**Wasit in your CI.** The testnet workflow runs: the free checks on every pull request, and the payment tier on testnet on a push to your default branch.",
              "**Testnet run from your terminal.** `wasit run` shows the checks passing on testnet (X402-01 to X402-11). X402-11 needs a reject case and a route that refuses that request; without it, it is skipped.",
              "**A complete submission.** A public repository with an English README, your UX session, and the Wasit report issue in English, complete and backed by evidence.",
              "**Your own service, your own key.** Wasit runs only against a service you operate. No key is ever committed or shown.",
            ],
          },
          {
            t: "p",
            text: "A skipped result is not a failure and not a pass. If fewer than 10 builders pass, fewer best builders are chosen. Ask for help in the Telegram group during the build days, before the deadline.",
          },
          { t: "h", text: "Step 2. The quality of your build" },
          { t: "p", text: "Among the projects that pass Step 1, we look at what you built and how well you show it." },
          {
            t: "ol",
            items: [
              "**The build.** Does your mini agent actually work? We run it from your README. The paid route answers after a payment, the checks pass in your CI, and what you describe is what we see.",
              "**x402 on Stellar.** How well is the payment side done? A sensible price, a pinned receiving address, a real reject case, and a flow that Wasit can confirm from the chain. MPP on top of x402 is a plus here, not a separate score.",
              "**Experimentation.** Did you try things? We read your report issue, your UX session and your commit history: what you tried, what broke, what you changed after Wasit told you something.",
              "**Idea and usefulness.** Is the idea yours, and worth building? Useful, niche or unusual all count.",
              "**Documentation and report.** Is it clear? An English README that lets someone else run your project, a report issue that is complete and backed by evidence, and a UX session that is honest about what was hard. Critical feedback about Wasit is welcome and is never marked down.",
            ],
          },
          { t: "p", text: "If two projects are close, the one whose results we can confirm more fully comes first." },
        ],
      },
    ],
  },
  {
    id: "best-builders",
    label: "Best Builders",
    wide: true,
    sections: [{ id: "winners", title: "Best builders", blocks: [{ t: "projects", bestOnly: true }] }],
  },
  {
    id: "projects",
    label: "Projects",
    wide: true,
    sections: [{ id: "all-projects", title: "All submitted projects", blocks: [{ t: "projects", bestOnly: false }] }],
  },
  {
    id: "faq",
    label: "FAQ",
    sections: [
      {
        id: "faq",
        title: "Frequently asked questions",
        blocks: [
          {
            t: "faq",
            items: [
              { q: "Who can join?", a: "Anyone who wants to build with x402 on Stellar. You take part alone: one builder, one project." },
              { q: "Do I need to know Stellar or x402 already?", a: "No. The workshop on Dec 21 covers the basics, and the starter repository gives you a working service to begin with." },
              {
                q: "Do I need to use x402?",
                a: "Yes, your project needs an x402 route on Stellar. You can also add MPP on a test network, but it is only an extra: x402 is required, and a project with MPP but no x402 route does not meet the Wasit standard. Wasit checks MPP on test networks only.",
              },
              {
                q: "Do I spend real money?",
                a: "No, not to take part. The required checks pay nothing: the payment checks run on Stellar testnet, and the checks on Stellar mainnet are read-only. Only the best builders run one paid check on Stellar mainnet, with a small amount that the Wasit Labs team sends to their accounts. Each transfer is agreed with you first.",
              },
              {
                q: "What is the paid check, exactly?",
                a: "One run of Wasit against your own service on mainnet, with your own key. Wasit signs at most $1 a payment and $5 a run, and it checks from the chain's own record that the payment arrived. Before it, each best builder posts a mainnet tester agreement as a comment on their report issue. The read-only checks on mainnet need no agreement, because they pay nothing.",
              },
              {
                q: "Is it safe to give Wasit my key?",
                a: "Use a key made only for this. Never use an account that holds other funds, because a Stellar secret key is not tied to a network. Never paste a key in a file in your repository, a chat or a screen recording.",
              },
              { q: "How are the best builders chosen?", a: "The Wasit Labs team chooses them by the criteria on the Judging criteria section: what runs counts for more than what is claimed." },
              {
                q: "What do I submit?",
                a: "Three links, all required: your public repository, a recording or notes of your own session using Wasit, and your Wasit report issue. The report issue also holds the output of your terminal runs and your CI runs on testnet and on mainnet. The README and the report issue must be written in English.",
              },
              {
                q: "Do I need to build an AI agent or a user interface?",
                a: "No. You build the paid service, the seller side. Wasit plays the paying agent that calls it and checks the payment on the chain. A front end is optional: if you add one, it is fine, but Wasit checks your paid route and the payment, not your screens. Keep every key on the server, never in a front end.",
              },
              { q: "Can I work in a team?", a: "No. Taking part is solo: each builder works on their own project and receives one prize." },
              {
                q: "What if fewer than 10 builders pass?",
                a: "Then fewer best builders are chosen. If you are stuck during the build days, ask in the Telegram group early: the Wasit Labs team helps before the deadline.",
              },
              { q: "Where will the best builders be announced?", a: "On Dec 25, on the official Wasit Labs Telegram group and the official Wasit Labs account on X." },
              { q: "Where do I ask questions?", a: "In the Wasit Labs Telegram group: t.me/wasitlabs." },
            ],
          },
        ],
      },
    ],
  },
]
