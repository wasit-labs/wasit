import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ProjectAvatar } from "@/components/community/ProjectAvatar"
import { ShareButton } from "@/components/community/ShareButton"
import { WORKSHOP_FACTS, WORKSHOP_SLUG } from "@/lib/workshop"
import { HOW_IT_WORKS } from "@/lib/workshop-how"
import { WORKSHOP_PROJECTS } from "@/lib/workshop-projects"
import "../../../../hackathon/hackathon.css"

type Params = Promise<{ slug: string; project: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return WORKSHOP_PROJECTS.map((p) => ({ slug: WORKSHOP_SLUG, project: p.slug }))
}

async function find(params: Params) {
  const { slug, project } = await params
  return slug === WORKSHOP_SLUG ? WORKSHOP_PROJECTS.find((p) => p.slug === project) : undefined
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = await find(params)
  return p ? { title: `${p.name} — Wasit`, description: `A mini agent built in ${WORKSHOP_FACTS.name}.` } : {}
}

const ICON = { viewBox: "0 0 24 24", width: 18, height: 18, "aria-hidden": true } as const

const GLOBE = (
  <svg {...ICON} fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18" />
  </svg>
)

const GITHUB = (
  <svg {...ICON} fill="currentColor">
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
  </svg>
)

const PLAY = (
  <svg {...ICON} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M10 8.5l6 3.5-6 3.5z" />
  </svg>
)

const short = (url: string) => url.replace(/^https:\/\//, "").replace(/\/$/, "")

export default async function ProjectPage({ params }: { params: Params }) {
  const p = await find(params)
  if (!p) notFound()

  const steps = HOW_IT_WORKS[p.slug]
  const owner = new URL(p.repo).pathname.split("/")[1]

  const links = [
    { label: "Project repository", href: p.repo, icon: GITHUB },
    ...(p.demo ? [{ label: "Demo", href: p.demo, icon: PLAY }] : []),
    ...(p.website ? [{ label: "Live website", href: p.website, icon: GLOBE }] : []),
    ...(p.mainnetUrl ? [{ label: "Live on mainnet", href: p.mainnetUrl, icon: GLOBE }] : []),
  ]

  return (
    <div className="hk-event">
      <div className="hk-project">
        <p className="hk-crumb">
          <Link href={`/community/${WORKSHOP_SLUG}?tab=projects`}>← Back to projects</Link>
        </p>

        <div className="hk-pgrid">
          <aside className="hk-pside">
            <ProjectAvatar logo={p.logo} large />

            <h2>Type</h2>
            <p className="hk-pcard-top">
              {p.tags.map((t) => <span key={t} className="hk-pill">{t}</span>)}
            </p>

            <h2>Builder</h2>
            <a className="hk-gh" href={`https://github.com/${owner}`} target="_blank" rel="noreferrer noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://github.com/${owner}.png?size=96`} alt="" width={40} height={40} />
              <span>
                <strong>@{owner}</strong>
                <small>GitHub profile</small>
              </span>
            </a>

            <h2>Links</h2>
            <ul className="hk-plinks">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer noopener">
                    <strong>{l.icon}{l.label}</strong>
                    <span>{short(l.href)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <div className="hk-pmain">
            <header className="hk-phead">
              <h1>{p.name}</h1>
              <ShareButton />
            </header>

            <section className="hk-box-card">
              <h2>About {p.name}</h2>
              <p>{p.description}</p>
            </section>

            {steps && (
              <section className="hk-box-card">
                <h2>How it works</h2>
                <ol className="hk-how">
                  {steps.map((s) => <li key={s}>{s}</li>)}
                </ol>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
