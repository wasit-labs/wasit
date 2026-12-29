import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import { CommunityStatusBadge } from "@/components/community/CommunityStatusBadge"
import { WorkshopTabs } from "@/components/community/WorkshopTabs"
import { COMMUNITY_EVENTS, communityStatusAtBuild } from "@/lib/community"
import { safeHttpsUrl } from "@/lib/hackathon"
import { RISEIN_URL, WORKSHOP_FACTS, WORKSHOP_SLUG } from "@/lib/workshop"
import "../../hackathon/hackathon.css"

export function generateStaticParams() {
  return [{ slug: WORKSHOP_SLUG }]
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  if ((await params).slug !== WORKSHOP_SLUG) return {}
  return { title: `${WORKSHOP_FACTS.name} — Wasit`, description: WORKSHOP_FACTS.summary }
}

export default async function WorkshopPage({ params }: { params: Promise<{ slug: string }> }) {
  if ((await params).slug !== WORKSHOP_SLUG) notFound()
  const event = COMMUNITY_EVENTS.find((e) => e.slug === WORKSHOP_SLUG)
  if (!event) notFound()
  const risein = safeHttpsUrl(RISEIN_URL ?? undefined)

  const over = communityStatusAtBuild(event) === "past"

  const cta = over ? (
    <span className="hackathon-button is-disabled" aria-disabled="true">Registration closed</span>
  ) : risein ? (
    <a className="hackathon-button" href={risein} target="_blank" rel="noreferrer noopener">
      Registration Open ↗
    </a>
  ) : (
    <span className="hackathon-button is-disabled" aria-disabled="true">Registration opens soon</span>
  )

  return (
    <div className="hk-event">
      <div className="hk-event-in">
        <p className="hk-crumb">
          <Link href="/community">Community</Link>
        </p>
        <div className="hk-top is-fixed">
          <div className="hk-event-cover is-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hk-event-img" src="/community/workshop-mini-agent.jpg" alt="Workshop and Build a Mini Agent, Dec 21 to 29, 2026" />
          </div>
          <div className="hk-info">
            <div className="hk-info-fill">
            <h1>{WORKSHOP_FACTS.name}</h1>
            <p className="hk-event-tagline">{WORKSHOP_FACTS.tagline}</p>
            <div className="hk-scroll">
            <dl className="hk-facts">
              <div>
                <dt>Status</dt>
                <dd><CommunityStatusBadge event={event} initial={communityStatusAtBuild(event)} /></dd>
              </div>
              <div>
                <dt>Start date</dt>
                <dd>{WORKSHOP_FACTS.startDate}</dd>
              </div>
              <div>
                <dt>End date</dt>
                <dd>{WORKSHOP_FACTS.endDate}</dd>
              </div>
              <div>
                <dt>Registration closes</dt>
                <dd>{WORKSHOP_FACTS.registrationCloses}</dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd>{WORKSHOP_FACTS.format}</dd>
              </div>
              <div className="hk-prize">
                <dt>Prize</dt>
                <dd>{WORKSHOP_FACTS.prize}</dd>
              </div>
              <div>
                <dt>Platform</dt>
                <dd>{WORKSHOP_FACTS.platform}</dd>
              </div>
              <div>
                <dt>Submission requirements</dt>
                <dd>
                  <ul className="hk-reqs">
                    {WORKSHOP_FACTS.submission.map((r) => (
                      <li key={r.label}>{r.label} <span className={r.need === "Required" ? "is-req" : ""}>{r.need}</span></li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt>Tech</dt>
                <dd className="hk-chips">{WORKSHOP_FACTS.tech.map((t) => <span key={t}>{t}</span>)}</dd>
              </div>
            </dl>
            </div>
            <div className="hackathon-cta hk-cta-desktop">
              {cta}
            </div>
            </div>
          </div>
        </div>

        {/* Phones: the button sits under the top bar while you read. */}
        <div className="hk-cta-bar">{cta}</div>

        <Suspense fallback={null}>
          <WorkshopTabs closed={over} />
        </Suspense>
      </div>
    </div>
  )
}
