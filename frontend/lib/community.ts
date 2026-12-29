/**
 * Content of /community: workshops, meetups and gatherings around Wasit.
 * Edited by hand and reviewed by Najmi before it is merged; the page renders
 * only what this file holds. An event is listed only once it is real: it has
 * a date (or is marked "to be announced") and an owner-approved description.
 *
 * Whether an event is upcoming or past is never typed in: code works it out
 * from its date.
 */

import { RISEIN_URL, WORKSHOP_FACTS, WORKSHOP_SLUG } from "./workshop"

export type CommunityKind = "Workshop" | "Meetup" | "Gathering"
export const COMMUNITY_KINDS: CommunityKind[] = ["Workshop", "Meetup", "Gathering"]

export type CommunityStatus = "live" | "upcoming" | "past"
export const COMMUNITY_STATUS_LABEL: Record<CommunityStatus, string> = { live: "Live now", upcoming: "Upcoming", past: "Past" }

export type CommunityEvent = {
  slug: string
  name: string
  kind: CommunityKind
  /** Who runs it. */
  host: string
  /** One short line for the card. */
  tagline: string
  /** ISO date (YYYY-MM-DD). null renders "Date to be announced". */
  date: string | null
  /** A city, or "Online". null renders nothing. */
  place: string | null
  /** Page of the event (sign-up or recap). Shown only if it is a valid https link. */
  url: string | null
  /** Path of this site's own page for the event (for example /community/<slug>). Wins over `url` on the card. */
  page?: string
  /** More 16:9 pictures for the header carousel of /community, after `image`. Each links to a path on this site. */
  slides?: { src: string; href: string; alt: string }[]
  /** Cover image in /public. Without it the card shows the generated art. */
  image?: string
  /** The moment the event goes live (ISO with offset). Without it an event is never "live", only upcoming or past. */
  liveFrom?: string
  /** The moment the event is over (ISO with offset). Without it an event is past after the end of `date` in UTC. */
  endsAt?: string
  /** Shown instead of the formatted date, for an event that runs over several days. */
  dateLabel?: string
}

/** Only events the owner has decided to list. `date` is the last day, so a multi-day event stays upcoming until it ends. */
export const COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    slug: WORKSHOP_SLUG,
    name: WORKSHOP_FACTS.name,
    kind: "Workshop",
    host: WORKSHOP_FACTS.host,
    tagline: WORKSHOP_FACTS.tagline,
    date: WORKSHOP_FACTS.lastDay,
    liveFrom: WORKSHOP_FACTS.liveFrom,
    endsAt: WORKSHOP_FACTS.endsAt,
    dateLabel: WORKSHOP_FACTS.dateLabel,
    place: WORKSHOP_FACTS.place,
    url: RISEIN_URL,
    page: `/community/${WORKSHOP_SLUG}`,
    image: "/community/workshop-mini-agent.jpg",
  },
]

/** Past from `endsAt` on. Otherwise live from `liveFrom` until the end of the last day; upcoming before; past after. No date counts as upcoming. */
export function communityStatus(e: CommunityEvent, now: number): CommunityStatus {
  if (e.endsAt && now >= Date.parse(e.endsAt)) return "past"
  if (!e.date) return "upcoming"
  const end = Date.parse(e.date)
  if (Number.isNaN(end)) return "upcoming"
  if (now >= end + 86_400_000) return "past"
  const from = e.liveFrom ? Date.parse(e.liveFrom) : NaN
  return !Number.isNaN(from) && now >= from ? "live" : "upcoming"
}

/** Same value on the server render, for pages built ahead of time. */
export function communityStatusAtBuild(e: CommunityEvent): CommunityStatus {
  return communityStatus(e, Date.now())
}

export function formatEventDate(date: string | null): string {
  if (!date) return "Date to be announced"
  const t = Date.parse(date)
  if (Number.isNaN(t)) return "Date to be announced"
  return new Date(t).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
}
