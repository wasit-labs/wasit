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
export const RISEIN_URL: string | null = null

export const REPORT_FORM_URL = "https://github.com/wasit-labs/wasit/issues/new?template=hackathon-report.yml"
export const STARTER_URL = "https://github.com/wasit-labs/wasit-starter"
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
  /** A small heading inside a section. */
  | { t: "h"; text: string }

export type Section = { id: string; title: string; blocks: Block[] }
export type Tab = { id: string; label: string; sections: Section[] }

export const WORKSHOP_FACTS = {
  name: "Workshop and Build a Mini Agent",
  tagline: "Learn, build, and run a mini agent powered by x402 on Stellar together with Wasit.",
  summary:
    "A short online sprint for builders who want to get hands-on with AI agents that can pay and get paid, and prove that the payment really worked.",
  host: "Wasit Labs",
  place: "Online",
  /** Used to work out upcoming or past: the last day of the program. */
  lastDay: "2026-12-29",
  dateLabel: "Dec 21–29, 2026",
  workshop: "Mon, Dec 21, 2026 · 19.00 WITA / 11.00 UTC",
  prize: "Rp 2,500,000 in total: Rp 250,000 for each of up to 10 best builders",
  platform: "RiseIn, Google Meet and GitHub",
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
            text: "Welcome to **Workshop and Build a Mini Agent**, a short online sprint for builders who want to get hands-on with AI agents that can pay and get paid, and prove that the payment really worked.",
          },
          {
            t: "p",
            text: "Software is starting to buy things on its own: an agent calls a paid API, pays for it, and moves on, with no person in the loop. But how do you know the payment actually arrived? A \"200 OK\" is not proof. The proof is on the chain. In this program you build a small agent or a paid service on Stellar, and you check it with Wasit, which runs the real payment flow and reads the result from the chain's own record.",
          },
          { t: "h", text: "What are you getting into?" },
          {
            t: "ul",
            items: [
              "**Learn the basics.** How agents, x402 and Stellar fit together, in an online workshop on Dec 21.",
              "**Build your own.** Turn the starter into a mini agent or a paid service with your own idea.",
              "**Test it for real.** Run Wasit from your terminal and in CI, and see what passes, what fails and why.",
              "**Get paid.** Add an x402 route on Stellar, so your service earns per request.",
              "**Ship something real.** Submit a working project with a clear README, and tell us honestly how it went.",
            ],
          },
          { t: "h", text: "Who is it for?" },
          {
            t: "p",
            text: "Anyone curious about agents and payments. You take part alone: one builder, one project. You do not need to have everything figured out before you start. Come curious, bring an idea you care about, and we will help you get to a working build.",
          },
          { t: "p", text: "Your idea. Your agent. Your proof." },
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
                text: "19.00 WITA / 11.00 UTC, online on Google Meet, about two hours. The workshop is recorded.",
              },
              {
                title: "Build your mini agent on Dec 22–24",
                text: "Start from the starter repository, follow the step-by-step guide, and run Wasit on testnet, on read-only mainnet and in CI.",
              },
              {
                title: "Open your report issue, then submit on RiseIn",
                text: "Open one report issue in the Wasit repository, then paste its link in the task \"Submit Your Final Project\" on RiseIn by Dec 24, 23.59 WITA / 15.59 UTC.",
              },
              {
                title: "Best builders: the paid mainnet run",
                text: "If you are announced as one of the best builders on Dec 25, you run one paid check on Stellar mainnet on Dec 27–28 and submit it in the task \"Paid Mainnet Run\".",
              },
            ],
          },
        ],
      },
      {
        id: "program-structure",
        title: "Program structure",
        blocks: [
          { t: "p", text: "Online, on Google Meet and GitHub. Every time is given in WITA (UTC+8) and in UTC." },
          {
            t: "days",
            items: [
              {
                when: "Dec 21 · 19.00 WITA / 11.00 UTC",
                title: "Workshop",
                text: "About two hours. Introduction to Stellar, AI agents and x402, an introduction to Wasit, hands-on practice, and the mini agent assignment. The workshop is recorded.",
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
              { when: "Dec 29", title: "Final report", text: "The event is summarized in a report." },
            ],
          },
        ],
      },
      {
        id: "join-and-follow",
        title: "Join and follow us",
        blocks: [
          { t: "p", text: "Welcome aboard! Four quick steps, and you will not miss a thing." },
          {
            t: "links",
            items: [
              { label: "Join the Wasit Labs Telegram group", href: TELEGRAM_URL, note: "Reminders and progress check-ins during the build days, help when you are stuck, and the announcement of the best builders on Dec 25." },
              { label: "Follow Wasit Labs on X", href: X_URL, note: "Updates, details and progress on what Wasit Labs is developing and building." },
              { label: "Follow Stellar Indonesia on X", href: STELLAR_INDONESIA_X_URL, note: "The Stellar community in Indonesia shares news, events and learning resources for builders like you." },
              { label: "Follow Wasit on GitHub", href: GITHUB_URL, note: "Star the repository to follow new releases of Wasit. Your report issue will also live here." },
            ],
          },
          {
            t: "p",
            text: "Following is not part of how the best builders are chosen, so there is nothing to prove or submit. Just join and follow.",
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
          {
            t: "p",
            text: "You have the idea. Now let's get you building. Everything you need is here: the starter, the guides, and the tools.",
          },
          { t: "h", text: "Getting started" },
          {
            t: "links",
            items: [
              { label: "Wasit Starter Repository", href: STARTER_URL, note: "The template you start from. Use it to create your own copy, with the Wasit config and a GitHub workflow already in place. Your mini agent is built here." },
              { label: "Wasit on GitHub", href: GITHUB_URL, note: "The source code and README of Wasit, the tool that tests your service. Open it to see the commands and the list of checks." },
              { label: "Wasit Guides", href: "https://www.usewasit.dev/docs", note: "Guides for installing Wasit, writing the config, running the checks and reading the results. Open it when a check fails and you want to know what it means." },
            ],
          },
          { t: "h", text: "Stellar tools" },
          {
            t: "links",
            items: [
              { label: "Stellar x402 Docs", href: "https://developers.stellar.org/docs/build/agentic-payments/x402", note: "Stellar's official guide to x402: how a paid API asks for payment and how a client pays on Stellar." },
              { label: "Stellar Lab", href: "https://lab.stellar.org", note: "A web tool to create a testnet account, fund it with Friendbot and add a USDC trustline. You need this before your agent can pay on testnet." },
              { label: "Test USDC Faucet (Circle)", href: "https://faucet.circle.com", note: "Free test USDC for Stellar testnet. It has no real value. Use it to fund the payer account of your agent." },
            ],
          },
          { t: "h", text: "Help" },
          {
            t: "links",
            items: [
              { label: "Wasit Labs Telegram", href: TELEGRAM_URL, note: "Ask here when you are stuck. Reminders and updates from the Wasit Labs team are posted here too." },
            ],
          },
        ],
      },
      {
        id: "step-by-step",
        title: "Build your mini agent, step by step",
        blocks: [
          {
            t: "p",
            text: "**What you are building.** A small service that gets paid over x402 on Stellar: one paid route that does something useful. The starter has one route, `POST /paid`, at $0.01 a call. You replace it with your own idea.",
          },
          { t: "h", text: "Before you start" },
          {
            t: "ul",
            items: [
              "Node 22 or later, and git.",
              "A GitHub account, with GitHub Actions turned on in your repository.",
              "Two Stellar testnet accounts, each with test XLM and a trustline to USDC: one that pays (Wasit signs with it) and one that receives (`payTo`). Stellar Lab can create and fund them. Get test USDC for the payer at faucet.circle.com.",
              "A testnet API key for the facilitator: `curl https://channels.openzeppelin.com/testnet/gen`. Do not run it while you record your screen. Keep it in your shell, never in a file in your repository.",
              "A mainnet API key for the facilitator, for Step 7: sign in with GitHub at https://channels.openzeppelin.com/gen. A testnet key does not work on mainnet, and the reverse. Never put it in a file in your repository.",
            ],
          },
          {
            t: "steps",
            items: [
              {
                title: "Make your repository",
                text: "Open the starter, click \"Use this template\", and create a public repository of your own. Clone it, then run `npm ci` and `npm test`.",
              },
              {
                title: "Put your receiving address in the config",
                text: "In `wasit.config.json`, replace the placeholder in `environments.testnet.pinned.payTo` with your testnet receiving address (not the payer's). Until you do, the seller refuses to start and says why.",
              },
              {
                title: "Run the free checks",
                text: "Set the key in your shell and run `npx -y @wasit-dev/cli@0.8.0 run --read-only --start`. Expect PASS for X402-01 to X402-05. Start your UX session recording or notes here (no key on screen).",
              },
              {
                title: "Run the payment checks on testnet",
                text: "Give Wasit the payer's testnet key in your shell (a key made only for testing) and run `npx -y @wasit-dev/cli@0.8.0 run --start`, saving the output to `testnet-run.txt`. Expect X402-01 to X402-11 to pass. It takes about two minutes.",
              },
              {
                title: "Make it yours (the build days)",
                text: "Replace the paid route in `src/routes.mjs` with your own idea, and keep the price low. Update the endpoint in `wasit.config.json`, including the reject case, so that X402-11 can run. Run steps 3 and 4 again until they pass. You may also add MPP on testnet as an extra. x402 stays required.",
              },
              {
                title: "Run Wasit in CI",
                text: "Commit and push. The workflow in `.github/workflows/wasit.yml` has three jobs. On every pull request, \"Wasit (testnet)\" runs the free checks and comments the result: open one pull request to see it. Then add two repository secrets (Settings, Secrets and variables, Actions): `WASIT_TESTNET_PAYER`, your testnet payer key (made only for testing), so that a push to main also runs the payment checks on testnet; and `OZ_MAINNET_API_KEY`, your mainnet facilitator key, for Step 7. Neither key reaches a pull request run.",
              },
              {
                title: "Run the read-only checks on Stellar mainnet (required)",
                text: "Your own service must pass X402-01 to X402-05 on Stellar mainnet, from your terminal and from your CI workflow. These checks pay nothing and need no Stellar secret key, only your mainnet facilitator key. Put your mainnet receiving address in `environments.mainnet.pinned.payTo` of `wasit.config.json`. Terminal 1: set the mainnet facilitator key in your shell as `OZ_API_KEY` and run `X402_NETWORK=stellar:pubnet npm start`. Terminal 2, in the same folder: `npx -y @wasit-dev/cli@0.8.0 run --read-only --env mainnet`. In CI, the job \"Wasit (mainnet, read-only)\" runs on every push to main once `OZ_MAINNET_API_KEY` is set. A submission without them is not complete. Only the best builders then run a paid check on mainnet, on Dec 27–28.",
              },
              {
                title: "Write your README in English",
                text: "What you built, how to run it, how Wasit is set up in it, and what you built during the build days.",
              },
              {
                title: "Open your report issue, then submit",
                text: "Open the Wasit report issue (written in English): what passed, what failed or was skipped, and anything that surprised you, with your command output. Then paste the link of the issue on RiseIn, in the task \"Submit Your Final Project\", before Dec 24, 23.59 WITA / 15.59 UTC. The issue holds every link: your repository, your UX session and your CI runs.",
              },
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
            text: "You built it, you tested it, now ship it! One link, your report issue, and you are in. Take a few minutes to make it clear, because this is what we read.",
          },
          {
            t: "notice",
            text: "Deadline: Dec 24, 2026, 23.59 WITA / 15.59 UTC. You submit one link on RiseIn, in the task \"Submit Your Final Project\": your Wasit report issue. Everything below goes inside that issue.",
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
            text: "A link to a recording or written notes of your own session using Wasit, from the first run to the result. Show the commands and the output. Do not show a key on screen.",
          },
          { t: "h", text: "3. Wasit report issue link" },
          {
            t: "ul",
            items: [
              "Open an issue in the Wasit repository with the report template, before you submit. The link to the template is below.",
              "Write it in English.",
              "Say what passed, what failed or was skipped, and anything that surprised you.",
              "Back it with evidence: command output and, where there is one, the transaction link.",
              "Include the links of three CI runs in your repository: a pull request with the Wasit (testnet) check, the payment checks on testnet (on a push to main or by hand), and the read-only checks on Stellar mainnet.",
              "Include the output of the read-only checks on Stellar mainnet (X402-01 to X402-05) from your terminal.",
            ],
          },
          { t: "p", text: "Optional: a short demo video of the project running, and a pitch that explains the problem, what you built and what comes next." },
          {
            t: "links",
            items: [{ label: "Open the report template", href: REPORT_FORM_URL, note: "Opens a new issue in the Wasit repository with the report form already in place." }],
          },
        ],
      },
      {
        id: "before-you-submit",
        title: "Before you press submit",
        blocks: [
          {
            t: "ul",
            items: [
              "The repository is public and the README is in English.",
              "The report issue is open, in English, and complete.",
              "Your UX session link opens without a login and shows no key.",
              "Your own service passes the read-only checks on Stellar mainnet (X402-01 to X402-05).",
              "Your report issue holds every link (repository, UX session, the three CI runs), and its link is in the task on RiseIn.",
            ],
          },
          {
            t: "p",
            text: "A submission that is not complete is sent back: we comment on your report issue, and you correct it in the same issue until the deadline. The best builders add their paid mainnet run (Dec 27–28) to the same report issue as comments, and paste the issue link in the task \"Paid Mainnet Run\".",
          },
        ],
      },
      {
        id: "tasks-on-risein",
        title: "Your tasks on RiseIn",
        blocks: [
          {
            t: "steps",
            items: [
              {
                title: "Submit Your Final Project",
                text: "One field: the link of your Wasit report issue. Everyone. Deadline Dec 24, 23.59 WITA / 15.59 UTC. The Wasit Labs team approves each submission by hand after checking the issue.",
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
              "You post the mainnet tester agreement as a comment on your report issue, then run the paid mainnet check on your own service (Dec 27–28), and submit the transaction link in the task \"Paid Mainnet Run\".",
              "The Wasit Labs team approves your final feedback in the report issue. We check that it is complete and backed by evidence. We do not check whether it is positive, and critical feedback is welcome. You have up to two correction rounds.",
            ],
          },
          {
            t: "p",
            text: "The funds for the paid check are sent by the Wasit Labs team. Each transfer is agreed with you first, and your key always stays with you.",
          },
          {
            t: "p",
            text: "**More than the reward.** The 10 best builders also get a valuable opportunity from the Wasit Labs team: they are given priority when we consider who to invite to follow-up conversations about next steps. Priority means we look at you first. It is not a promise, and an invitation is not guaranteed.",
          },
        ],
      },
      {
        id: "judging-criteria",
        title: "Judging criteria",
        blocks: [
          {
            t: "p",
            text: "Wasit is the entry requirement: a project must meet the Wasit standard before the rest of it is judged. The Wasit Labs team chooses up to 10 best builders in two steps. What runs counts for more than what is claimed, and anything that cannot be confirmed counts as not done.",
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
              "**Idea and usefulness.** What makes your agent worth building? Useful, niche or unusual all count. We want an idea that is yours.",
              "**Documentation and report.** Is it clear? An English README that lets someone else run your project, a report issue that is complete and backed by evidence, and a UX session that is honest about what was hard. Critical feedback about Wasit is welcome and is never marked down.",
            ],
          },
          { t: "p", text: "If two projects are close, the one whose results we can confirm more fully comes first." },
        ],
      },
    ],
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
                a: "One link: your Wasit report issue. It holds every link of your project: your repository, a recording or notes of your own session using Wasit, the output of your terminal runs, and your CI runs on testnet and on mainnet. The README and the report issue must be written in English.",
              },
              { q: "Can I work in a team?", a: "No. Taking part is solo: each builder works on their own project and receives one prize." },
              {
                q: "What if fewer than 10 builders pass?",
                a: "Then fewer best builders are chosen. We would rather review carefully than quickly. If you are stuck during the build days, ask in the Telegram group early: the Wasit Labs team helps before the deadline.",
              },
              { q: "Where will the best builders be announced?", a: "On Dec 25, on the official Wasit Labs Telegram group and the official Wasit Labs account on X. Follow both so you do not miss it." },
              { q: "Where do I ask questions?", a: "In the Wasit Labs Telegram group: t.me/wasitlabs." },
            ],
          },
        ],
      },
    ],
  },
]
