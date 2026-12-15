import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import { CoverArt } from "@/components/hackathon/art"
import { EventTabs, type BuildView } from "@/components/hackathon/EventTabs"
import { StatusBadge } from "@/components/hackathon/StatusBadge"
import {
  HACKATHONS,
  findHackathon,
  formatMoment,
  formatTimeline,
  githubProfileUrl,
  statusAtBuild,
  safeHttpsUrl,
  stellarTestnetTxUrl,
} from "@/lib/hackathon"
import "../hackathon.css"

export function generateStaticParams() {
  return HACKATHONS.map((h) => ({ slug: h.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const h = findHackathon((await params).slug)
  return h ? { title: `${h.name} — Wasit`, description: h.summary } : {}
}

export default async function HackathonPage({ params }: { params: Promise<{ slug: string }> }) {
  const h = findHackathon((await params).slug)
  if (!h) notFound()

  // Submission text is untrusted: every link is checked here, on the server, before it reaches the page.
  const builds: BuildView[] = h.showcase.map((p) => {
    const tx = stellarTestnetTxUrl(p.txHash)
    return {
      name: p.name,
      team: p.team,
      summary: p.summary,
      network: p.network,
      verified: Boolean(p.verified && tx),
      repo: safeHttpsUrl(p.repoUrl),
      demo: safeHttpsUrl(p.demoUrl),
      tx,
      members: (p.members ?? []).flatMap((user) => {
        const url = githubProfileUrl(user)
        return url ? [{ user, url }] : []
      }),
    }
  })

  return (
    <div className="hk-event">
      <div className="hk-event-in">
          <p className="hk-crumb">
            <Link href="/hackathon">Hackathons</Link>
          </p>
          <div className="hk-top">
            <div className="hk-event-cover">
              <CoverArt variant={0} />
            </div>
            <div className="hk-info">
              <h1>{h.name}</h1>
              <p className="hk-event-tagline">{h.tagline}</p>
              <dl className="hk-facts">
                <div>
                  <dt>Status</dt>
                  <dd><StatusBadge hackathon={h} initial={statusAtBuild(h)} /></dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>{formatTimeline(h.starts, h.ends)}</dd>
                </div>
                <div>
                  <dt>Prize pool</dt>
                  <dd className={h.prizePool ? "" : "is-tba"}>{h.prizePool ?? "To be announced"}</dd>
                </div>
                <div>
                  <dt>Platform</dt>
                  <dd className={h.platform ? "" : "is-tba"}>{h.platform ?? "To be announced"}</dd>
                </div>
                <div>
                  <dt>Tech</dt>
                  <dd className="hk-chips">{h.tech.map((t) => <span key={t}>{t}</span>)}</dd>
                </div>
              </dl>
              <div className="hackathon-cta">
                {h.formUrl ? (
                  <a className="hackathon-button" href={h.formUrl} target="_blank" rel="noreferrer noopener">
                    Submit your project ↗
                  </a>
                ) : (
                  <span className="hackathon-button is-disabled" aria-disabled="true">Submissions open soon</span>
                )}
              </div>
            </div>
          </div>

          <Suspense fallback={null}>
            <EventTabs
              summary={h.summary}
              requirements={h.requirements}
              rules={h.rules}
              rulesNotice={h.rulesNotice}
              before={h.before}
              eligibility={h.eligibility}
              judging={h.judging}
              terms={h.terms}
              tracks={h.tracks}
              winners={h.winners}
              faq={h.faq}
              ideas={h.ideas}
              resources={h.resources}
              inspiration={h.inspiration}
              keyDates={[
                { label: "Submissions open", value: formatMoment(h.starts) },
                { label: "Submission deadline", value: formatMoment(h.ends) },
                { label: "Winners announced", value: formatMoment(h.winnersAnnounced) },
              ]}
              judgingNote={h.judgingNote}
              reportUrl={h.reportUrl}
              formUrl={h.formUrl}
              prizePool={h.prizePool}
              opportunities={h.opportunities}
              opportunitiesNotice={h.opportunitiesNotice}
              prizeIntro={h.prizeIntro}
              prizeNotes={h.prizeNotes}
              builds={builds}
            />
          </Suspense>
      </div>
    </div>
  )
}
