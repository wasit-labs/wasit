/**
 * Content of /blog. Edited by hand and reviewed by Najmi before it is merged;
 * the pages render only what this file holds. Every number carries its date.
 */

import { RISEIN_URL, WORKSHOP_SLUG } from "./workshop"

/** Paragraph text may hold links written as [words](address). */
const project = (name: string, slug: string) => `[${name}](/community/${WORKSHOP_SLUG}/projects/${slug})`

export type BlogBlock =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "img"; src: string; alt: string; caption?: string }
  | { t: "youtube"; id: string; title: string }
  | { t: "quote"; text: string; by: string; href: string }

export interface BlogPost {
  slug: string
  title: string
  summary: string
  author: string
  /** The filter group on /blog. */
  topic: "Workshop" | "Product" | "Builders"
  /** ISO date and the text shown for it. */
  date: string
  dateLabel: string
  cover: { src: string; alt: string }
  body: BlogBlock[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "from-zero-to-stellar-mainnet",
    title: "From Workshop to Stellar Mainnet",
    summary: "Builders started without an agent. By December 27, ten had run a paid check on Stellar mainnet.",
    topic: "Workshop",
    author: "Wasit Labs",
    date: "2026-12-27",
    dateLabel: "Dec 27, 2026",
    cover: { src: "/blog/workshop-to-mainnet.png", alt: "From Workshop to Stellar Mainnet: learn, build, test, go live" },
    body: [
      { t: "p", text: "AI agents can pay for API calls on their own. In December 2026 we asked builders to sell something to them, then to prove that the money arrived." },

      { t: "p", text: `Stellar and Rise In supported the program. You can find the tasks and the submission steps on the [program page on Rise In](${RISEIN_URL}).` },

      { t: "h", text: "Builders started with one paid route" },
      { t: "p", text: "We ran [Workshop and Build a Mini Agent](/community/workshop-build-a-mini-agent) online for builders who knew the basics of Stellar and had not built an agent yet. In the December 21 workshop we introduced AI agents, [x402 on Stellar](https://developers.stellar.org/docs/build/agentic-payments/x402), [MPP](https://developers.stellar.org/docs/build/agentic-payments/mpp) and Wasit. Three build days followed." },
      { t: "youtube", id: "p7b4Y0kfvcw", title: "Recording of Workshop and Build a Mini Agent" },
      { t: "p", text: "MPP, the Machine Payments Protocol, handles payments between machines in two modes. In charge mode, an agent pays once for each request. In session mode, it opens a payment channel through a smart contract, makes many small payments off-chain and settles when it closes the channel. Session mode suits an agent that calls the same paid API all day." },
      { t: "p", text: "Wasit tests both. We required x402 in this program and let builders try MPP on test networks." },
      { t: "p", text: "Each builder made one service with one paid route from a [ready starter](https://github.com/wasit-labs/wasit-starter). We did not ask for a front end. We counted 45 participants and 20 submitted projects. Separately, builders filed 19 Wasit reports in our repository. The Rise In records of December 24 list 36 participants from Indonesia, one from India, one from Nigeria and seven with no country given." },

      { t: "img", src: "/blog/slide-x402.jpg", alt: "Workshop slide explaining the x402 payment flow", caption: "At the workshop: how x402 works. The agent asks, the server answers 402 with a price, the agent pays, and the content is sent after the facilitator verifies the payment." },
      { t: "quote", text: "Remember: what the judges test and score is an agent that sells, not an agent that pays for someone else's service. You are the one selling.", by: "Muhammad Dzakwan Najmi, founder of Wasit, at the workshop (translated from Indonesian)", href: "https://youtu.be/p7b4Y0kfvcw" },

      { t: "h", text: "We selected ten Best Builders" },
      { t: "img", src: "/blog/best-builders.png", alt: "Congratulations, Best Builders: the logos of the ten projects" },
      { t: "p", text: `Five of the projects help an agent decide before it pays or signs. ${project("Sealed", "sealed")} says whether a contract's code can still be changed, ${project("Tilik", "tilik")} simulates a transaction before it is signed, ${project("PayGuard", "payguard")} judges another seller's payment offer, ${project("QRIS Guard", "qris-guard")} checks a QRIS payment code, and ${project("Stellar Asset Risk Check", "stellar-asset-risk")} says whether an issuer can freeze or claw back a balance.` },
      { t: "p", text: `The other five sell a payment tool or a direct answer. ${project("Tender", "tender")} buys only the USDC an agent is missing, ${project("Lunice", "lunice")} confirms whether a payment landed, ${project("HashGuard x402", "hashguard")} sells digital goods against a content hash, ${project("Anchor Finder", "anchor-finder")} shows what a Stellar anchor offers, and ${project("Hijri Date x402", "hijri-date")} converts dates between calendars.` },

      { t: "h", text: "Wasit paid each service and read the chain" },
      { t: "p", text: "Wasit plays the buyer. It calls your paid route, pays, and reads the settlement from the chain. Answering 402 Payment Required is only the first check." },
      { t: "p", text: "Your service must settle a valid payment for the advertised amount. It must refuse a broken signature, a replay, an underpayment and an expired authorization. If it rejects a request, it must leave the buyer's money alone. Builders ran these payment checks on testnet, where the money has no value." },

      { t: "img", src: "/blog/slide-why-wasit.jpg", alt: "Workshop slide on why Wasit matters: a 200 OK reply against the record on the blockchain", caption: "At the workshop: why the check matters. A service can answer 200 OK while the money never arrived." },
      { t: "quote", text: "It does not stop at a server that says OK. It makes sure the payment really arrived, not just that the API server replied.", by: "Muhammad Dzakwan Najmi, founder of Wasit, at the workshop (translated from Indonesian)", href: "https://youtu.be/p7b4Y0kfvcw" },

      { t: "h", text: "Builders took their projects to Stellar mainnet" },
      { t: "p", text: "As of December 27, 2026, ten projects had passed the read-only checks on their own live mainnet URL, and ten had run the full paid check on Stellar mainnet. We sent the funds for the paid runs. Most builders ran them against a server on their own machine, and we did not rerun the tests. The paid mainnet runs covered x402. MPP testing remained on test networks." },
      { t: "quote", text: "That is the difference between \"the facilitator says it worked\" and \"the chain says it worked\", and it is why I trust this check.", by: "The builder of Stellar Asset Risk Check, in their report", href: "https://github.com/wasit-labs/wasit/issues/112#issuecomment-8098770487" },
      { t: "p", text: "The same builder also listed [what got in the way](https://github.com/wasit-labs/wasit/issues/112). Our command line keeps no wallet of its own, we document no backup for the test USDC faucet, and a paid run prints nothing while it waits at the end." },

      { t: "h", text: "What comes next" },
      { t: "p", text: "Thank you to everyone who took part. We want to see what you build next." },
      { t: "p", text: "Building a paid API for agents? [Run Wasit on it](/docs) and tell us what breaks." },
    ],
  },
]
