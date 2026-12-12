"use client"

import Link from "next/link"
import { useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { ExtLink } from "@/components/hackathon/ExtLink"
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right"
import { RichText } from "@/components/hackathon/RichText"
import { DocsCallout } from "@/components/docs-callout"
import { TELEGRAM_URL } from "@/lib/social"
import { OutlineMenu, type OutlineEntry } from "@/components/hackathon/OutlineMenu"
import type { Faq, IdeaGroup, JudgingCriterion, RequirementGroup, TermsSection, ResourceGroup, Track, Winner } from "@/lib/hackathon"

/** A build with its links already checked on the server (safeHttpsUrl, stellarTestnetTxUrl). */
export type BuildView = {
  name: string
  team: string
  summary: string
  network: string
  verified: boolean
  repo: string | null
  demo: string | null
  tx: string | null
  members: { user: string; url: string }[]
}

type Props = {
  summary: string
  requirements: RequirementGroup[]
  rules: string[]
  rulesNotice: string | null
  before: RequirementGroup[]
  eligibility: string[]
  judging: JudgingCriterion[]
  terms: TermsSection[]
  tracks: Track[]
  winners: Winner[]
  faq: Faq[]
  ideas: IdeaGroup[]
  resources: ResourceGroup[]
  inspiration: ResourceGroup[]
  keyDates: { label: string; value: string }[]
  reportUrl: string | null
  formUrl: string | null
  judgingNote: string | null
  prizePool: string | null
  opportunities: string[]
  opportunitiesNotice: string | null
  prizeIntro: string | null
  prizeNotes: string[]
  builds: BuildView[]
}

const TABS = [
  { id: "winners", label: "Winners" },
  { id: "details", label: "Details" },
  { id: "builds", label: "Builds" },
  { id: "hackers", label: "Hackers" },
  { id: "ideas", label: "Ideas & Inspiration" },
  { id: "resources", label: "Resources" },
] as const
type TabId = (typeof TABS)[number]["id"]

/** These tabs have an outline on the left; the others use the full width. */
const WITH_OUTLINE: TabId[] = ["details", "ideas", "resources"]

const isTab = (v: string | null): v is TabId => TABS.some((t) => t.id === v)

/** A titled box: the title sits on the border, and the heading id feeds the outline. */
function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="hk-sec">
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  )
}

/** Titles of the Details sections: the boxes and the outline read the same list. */
const DETAILS = {
  overview: "Overview",
  "submission-requirements": "Submission requirements",
  rules: "Rules",
  "before-the-hackathon": "Before the hackathon",
  eligibility: "Team and participant eligibility",
  "judging-criteria": "Judging criteria",
  prizes: "Prize pool",
  opportunities: "Opportunities",
  "key-dates": "Key dates",
  tracks: "Tracks",
  "hackathon-support": "Hackathon support",
  "terms-and-conditions": "Terms and conditions",
} as const
const entriesOf = (o: Record<string, string>): OutlineEntry[] => Object.entries(o).map(([id, label]) => ({ id, label }))

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

export function EventTabs({ summary, requirements, rules, rulesNotice, before, eligibility, judging, terms, tracks, winners, faq, ideas, resources, inspiration, keyDates, reportUrl, formUrl, judgingNote, prizePool, opportunities, opportunitiesNotice, prizeIntro, prizeNotes, builds }: Props) {
  const params = useSearchParams()
  const first = params.get("tab")
  const [tab, setTab] = useState<TabId>(isTab(first) ? first : "details")
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})

  // Builders, once each, with the projects they appear in.
  const hackers = new Map<string, { url: string; projects: string[] }>()
  for (const b of builds)
    for (const m of b.members) {
      const cur = hackers.get(m.user) ?? { url: m.url, projects: [] }
      cur.projects.push(b.name)
      hackers.set(m.user, cur)
    }

  const counts: Partial<Record<TabId, number>> = { builds: builds.length, hackers: hackers.size }
  const outline = WITH_OUTLINE.includes(tab)
  const outlineEntries: OutlineEntry[] =
    tab === "details"
      ? entriesOf(DETAILS).filter((e) => (e.id !== "opportunities" || opportunities.length > 0) && (e.id !== "before-the-hackathon" || before.length > 0) && (e.id !== "eligibility" || eligibility.length > 0) && (e.id !== "judging-criteria" || judging.length > 0) && (e.id !== "terms-and-conditions" || terms.length > 0))
      : tab === "ideas"
        ? [...ideas, ...inspiration].map((g) => ({ id: slug(g.group), label: g.group }))
        : tab === "resources"
          ? resources.map((g) => ({ id: slug(g.group), label: g.group }))
          : []

  function select(id: TabId) {
    if (!isTab(id)) return
    setTab(id)
    refs.current[id]?.scrollIntoView({ block: "start", behavior: "smooth" })
    const url = new URL(window.location.href)
    if (id === "details") url.searchParams.delete("tab")
    else url.searchParams.set("tab", id)
    window.history.replaceState(null, "", url)
  }
  function onKey(e: React.KeyboardEvent, i: number) {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
    if (!d) return
    e.preventDefault()
    const next = TABS[(i + d + TABS.length) % TABS.length].id
    select(next)
    refs.current[next]?.focus()
  }

  const renderLinks = (groups: ResourceGroup[]) =>
    groups.map((g) => (
      <Section key={g.group} id={slug(g.group)} title={g.group}>
        {g.intro && <p className="hk-intro">{g.intro}</p>}
        <ul>
          {g.links.map((l) => (
            <li key={l.href}>
              {l.href.startsWith("/") ? <Link href={l.href}>{l.label}</Link> : <ExtLink href={l.href}>{l.label}</ExtLink>} — {l.note}
            </li>
          ))}
        </ul>
      </Section>
    ))

  return (
    <div className="hk-tabs">
      <div role="tablist" aria-label="Hackathon" className="hk-tablist">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[t.id] = el }}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            className="hk-tab"
            onClick={() => select(t.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.label}
            {counts[t.id] !== undefined && <em>{counts[t.id]}</em>}
          </button>
        ))}
      </div>

      <div className={`hk-body${outline ? " has-outline" : ""}`}>
        {outline && outlineEntries.length > 0 && (
          <aside className="hk-outline">
            {/* key: a fresh outline for each tab */}
            <OutlineMenu key={tab} entries={outlineEntries} />
          </aside>
        )}

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="hk-panel typeset typeset-docs">
          {tab === "winners" &&
            (winners.length === 0 ? (
              <p className="hackathon-empty">Winners will be announced after the hackathon ends and the submissions are reviewed. The announcement can come later than planned if judging takes longer, because of deliberation and the number of submissions.</p>
            ) : (
              <ol>{winners.map((w) => <li key={w.place}><strong>{w.place}</strong> · {w.project} ({w.team})</li>)}</ol>
            ))}

          {tab === "details" && (
            <>
              <Section id="overview" title={DETAILS["overview"]}>
                <p>{summary}</p>
              </Section>
              <Section id="submission-requirements" title={DETAILS["submission-requirements"]}>
                {requirements.map((g) => (
                  <div key={g.group} className="hk-req">
                    <h3>{g.group}</h3>
                    <ul>{g.items.map((it) => <li key={it}><RichText onTab={(id) => select(id as TabId)} text={it} /></li>)}</ul>
                  </div>
                ))}
                {reportUrl && (
                  <div className="hk-submit">
                    <p className="hk-submit-cap"><strong>GitHub</strong> · where you open your Wasit report</p>
                    <ExtLink href={reportUrl}>Open your Wasit report</ExtLink>
                  </div>
                )}
                <div className="hk-submit">
                  <p className="hk-submit-cap"><strong>Tally</strong> · the form to submit your project</p>
                  {formUrl ? (
                    <ExtLink href={formUrl}>Submit your project</ExtLink>
                  ) : (
                    <span className="hk-ext is-pending" aria-disabled="true" title="The form link will be added here">
                      Submit your project
                      <ArrowUpRightIcon size={16} aria-hidden />
                    </span>
                  )}
                </div>
              </Section>
              <Section id="rules" title={DETAILS["rules"]}>
                <ul>{rules.map((r) => <li key={r}><RichText onTab={(id) => select(id as TabId)} text={r} /></li>)}</ul>
                {rulesNotice && (
                  <p className="hk-notice" role="note">
                    <strong>Important.</strong> {rulesNotice}
                  </p>
                )}
              </Section>
              {before.length > 0 && (
                <Section id="before-the-hackathon" title={DETAILS["before-the-hackathon"]}>
                  {before.map((g) => (
                    <div key={g.group} className="hk-req">
                      <h3>{g.group}</h3>
                      {g.warning && <DocsCallout><p><RichText onTab={(id) => select(id as TabId)} text={g.warning} /></p></DocsCallout>}
                      <ul>{g.items.map((it) => <li key={it}><RichText onTab={(id) => select(id as TabId)} text={it} /></li>)}</ul>
                    </div>
                  ))}
                </Section>
              )}
              {eligibility.length > 0 && (
                <Section id="eligibility" title={DETAILS["eligibility"]}>
                  <ul>{eligibility.map((e) => <li key={e}><RichText onTab={(id) => select(id as TabId)} text={e} /></li>)}</ul>
                </Section>
              )}
              {judging.length > 0 && (
                <Section id="judging-criteria" title={DETAILS["judging-criteria"]}>
                  <ul>{judging.map((j) => <li key={j.name}><strong>{j.name}.</strong> <RichText onTab={(id) => select(id as TabId)} text={j.text} /></li>)}</ul>
                </Section>
              )}
              <Section id="prizes" title={prizePool ? `${prizePool} Prize Pool` : DETAILS["prizes"]}>
                {prizePool ? (
                  prizeIntro && <p><RichText onTab={(id) => select(id as TabId)} text={prizeIntro} /></p>
                ) : (
                  <p className="hackathon-empty">The prize pool will be announced.</p>
                )}
                {prizeNotes.length > 0 && <ul>{prizeNotes.map((n) => <li key={n}>{n}</li>)}</ul>}
              </Section>
              {opportunities.length > 0 && (
                <Section id="opportunities" title={DETAILS["opportunities"]}>
                  <ul>{opportunities.map((o) => <li key={o}><RichText onTab={(id) => select(id as TabId)} text={o} /></li>)}</ul>
                  {opportunitiesNotice && (
                    <p className="hk-notice" role="note">
                      <strong>Important.</strong> {opportunitiesNotice}
                    </p>
                  )}
                </Section>
              )}
              <Section id="key-dates" title={DETAILS["key-dates"]}>
                <dl className="hk-faq">
                  {keyDates.map((d) => (
                    <div key={d.label}><dt>{d.label}</dt><dd>{d.value}</dd></div>
                  ))}
                </dl>
                {judgingNote && <p>{judgingNote}</p>}
              </Section>
              <Section id="tracks" title={DETAILS["tracks"]}>
                {tracks.length === 0 ? (
                  <p className="hackathon-empty">Tracks have not been announced yet.</p>
                ) : (
                  <ul>{tracks.map((t) => <li key={t.name}><strong>{t.name}</strong>: <RichText onTab={(id) => select(id as TabId)} text={t.description} /></li>)}</ul>
                )}
              </Section>
              <Section id="hackathon-support" title={DETAILS["hackathon-support"]}>
                {faq.length > 0 && (
                  <dl className="hk-faq">
                    {faq.map((f) => (
                      <div key={f.q}><dt>{f.q}</dt><dd><RichText onTab={(id) => select(id as TabId)} text={f.a} /></dd></div>
                    ))}
                  </dl>
                )}
                <p>
                  Have a question about the hackathon? Ask it in the{" "}
                  <ExtLink href={TELEGRAM_URL}>Wasit Labs Telegram group</ExtLink>.
                </p>
              </Section>
              {terms.length > 0 && (
                <Section id="terms-and-conditions" title={DETAILS["terms-and-conditions"]}>
                  {terms.map((t, i) => (
                    <div key={t.title} className="hk-req">
                      <h3>{i + 1}. {t.title}</h3>
                      <ul>{t.items.map((it) => <li key={it}><RichText onTab={(id) => select(id as TabId)} text={it} /></li>)}</ul>
                    </div>
                  ))}
                  <p>By taking part in the Mini Agent Hackathon, you confirm that you have read, understood and accepted these terms.</p>
                </Section>
              )}
            </>
          )}

          {tab === "builds" &&
            (builds.length === 0 ? (
              <p className="hackathon-empty">No builds yet. The first ones will appear here once they are submitted and reviewed.</p>
            ) : (
              <ul className="hackathon-grid">
                {builds.map((b) => (
                  <li key={`${b.team}-${b.name}`} className="hackathon-card">
                    <h3>{b.name}</h3>
                    <p className="hackathon-team">{b.team}</p>
                    <p>{b.summary}</p>
                    <p className="hackathon-meta">
                      <span className="changelog-badge">{b.network}</span>
                      {b.verified && b.tx && <span className="changelog-badge">settlement read on chain</span>}
                    </p>
                    <p className="hackathon-links">
                      {b.repo && <a href={b.repo} target="_blank" rel="noreferrer noopener">Repository ↗</a>}
                      {b.demo && <a href={b.demo} target="_blank" rel="noreferrer noopener">Demo ↗</a>}
                      {b.tx && <a href={b.tx} target="_blank" rel="noreferrer noopener">Transaction ↗</a>}
                    </p>
                  </li>
                ))}
              </ul>
            ))}

          {tab === "hackers" &&
            (hackers.size === 0 ? (
              <p className="hackathon-empty">
                No builders listed yet. A builder appears here with their GitHub account once their project is reviewed and
                they ticked the box that allows it.
              </p>
            ) : (
              <ul className="hk-hackers">
                {Array.from(hackers.entries()).map(([user, h]) => (
                  <li key={user}>
                    <span className="hk-avatar" aria-hidden="true">{user.slice(0, 1).toUpperCase()}</span>
                    <span>
                      <a href={h.url} target="_blank" rel="noreferrer noopener">@{user} ↗</a>
                      <small>{h.projects.join(", ")}</small>
                    </span>
                  </li>
                ))}
              </ul>
            ))}

          {tab === "ideas" && (
            <>
              {ideas.length === 0 ? (
                <p className="hackathon-empty">Ideas will be added here.</p>
              ) : (
                ideas.map((g) => (
                  <Section key={g.group} id={slug(g.group)} title={g.group}>
                    <ul>{g.items.map((it) => <li key={it.title}><strong>{it.title}.</strong> {it.text}</li>)}</ul>
                  </Section>
                ))
              )}
              {renderLinks(inspiration)}
            </>
          )}

          {tab === "resources" &&
            (resources.length === 0 ? <p className="hackathon-empty">Resources will be added here.</p> : renderLinks(resources))}
        </div>
      </div>
    </div>
  )
}
