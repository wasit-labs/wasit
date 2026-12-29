"use client"

import Link from "next/link"
import { useState } from "react"
import { ProjectAvatar } from "@/components/community/ProjectAvatar"
import GlideSelect from "@/components/ui/GlideSelect"
import { WORKSHOP_SLUG } from "@/lib/workshop"
import { WORKSHOP_PROJECTS, type WorkshopProject } from "@/lib/workshop-projects"

type Sort = "relevant" | "name" | "activity"

const TYPES = [...new Set(WORKSHOP_PROJECTS.flatMap((p) => p.tags))].sort()

/** A word found in the name counts more than in a category, and that more than in the description. */
function score(p: WorkshopProject, words: string[]) {
  const where = [[p.name, 4], [[...p.tags, p.best ? "best builder" : ""].join(" "), 2], [p.description, 1]] as const
  let total = 0
  for (const word of words) {
    const hit = where.find(([text]) => text.toLowerCase().includes(word))
    if (!hit) return 0
    total += hit[1]
  }
  return total
}

/** The project cards of a workshop tab. The full list can be searched, filtered and sorted; the best builders do not need it. */
export function ProjectCards({ bestOnly }: { bestOnly: boolean }) {
  const [query, setQuery] = useState("")
  const [type, setType] = useState("all")
  const [sort, setSort] = useState<Sort>("relevant")
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  // "Relevant" is the list's own order (best builders first), then by how well a search matches.
  let shown = WORKSHOP_PROJECTS.filter((p) =>
    bestOnly ? p.best : (type === "all" || p.tags.includes(type)) && (words.length === 0 || score(p, words) > 0),
  )
  if (sort === "name") shown = shown.toSorted((a, b) => a.name.localeCompare(b.name))
  else if (sort === "activity") shown = shown.toSorted((a, b) => b.github.lastPush.localeCompare(a.github.lastPush))
  else if (words.length > 0) shown = shown.toSorted((a, b) => score(b, words) - score(a, words))

  return (
    <div className="not-typeset">
      {!bestOnly && (
        <div className="hk-psearch">
          <label className="hk-search">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by project or category"
              aria-label="Search projects"
            />
          </label>
          <div className="hk-sort">
            <GlideSelect
              ariaLabel="Type"
              value={type}
              onChange={(v) => setType(String(v))}
              options={[{ value: "all", label: "All types" }, ...TYPES.map((t) => ({ value: t, label: t }))]}
              flip={false}
              size="lg"
              radius={8}
              menuWidth={190}
              accentColor="#2a8dff"
              surfaceColor="var(--bg)"
              highlightColor="color-mix(in srgb, var(--fg) 9%, var(--bg))"
              textColor="var(--fg)"
            />
          </div>
          <div className="hk-sort">
            <GlideSelect
              ariaLabel="Sort by"
              value={sort}
              onChange={(v) => setSort(v as Sort)}
              options={[
                { value: "relevant", label: "Relevant" },
                { value: "name", label: "Name A–Z" },
                { value: "activity", label: "Recent activity" },
              ]}
              flip={false}
              size="lg"
              radius={8}
              menuWidth={190}
              accentColor="#2a8dff"
              surfaceColor="var(--bg)"
              highlightColor="color-mix(in srgb, var(--fg) 9%, var(--bg))"
              textColor="var(--fg)"
            />
          </div>
          <p role="status">{shown.length} of {WORKSHOP_PROJECTS.length} projects</p>
        </div>
      )}
      {bestOnly && (
        <div className="hk-honor">
          <header>
            <div>
              <h3><span>Congratulations,</span> Best Builders!</h3>
              <p>
                To everyone who joined Workshop and Build a Mini Agent: thank you. The builders below turned an idea into a paid
                service an AI agent can use, and put it to the test with Wasit.
              </p>
              <p className="hk-honor-prize">Rp 2,500,000 reward pool · Rp 250,000 per best builder</p>
            </div>
            <p className="hk-stickers" aria-hidden>
              {shown.map((p) => <ProjectAvatar key={p.slug} logo={p.logo} large />)}
            </p>
          </header>
          <ul>
            {shown.map((p) => (
              <li key={p.slug}>
                <Link href={`/community/${WORKSHOP_SLUG}/projects/${p.slug}`}>
                  <span className="hk-stub"><ProjectAvatar logo={p.logo} /></span>
                  <span className="hk-ticket">
                    <strong>{p.name}</strong>
                    <small>{p.tags.join(" · ")}</small>
                    <span>{p.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {!bestOnly && <ul className="hk-projects">
        {shown.map((p) => (
          <li key={p.slug}>
            <Link href={`/community/${WORKSHOP_SLUG}/projects/${p.slug}`}>
              <span className="hk-pcard-top">
                {p.tags.map((t) => <span key={t} className="hk-pill">{t}</span>)}
              </span>
              <span className="hk-pcard-head">
                <ProjectAvatar logo={p.logo} />
                <strong>{p.name}</strong>
              </span>
              <span className="hk-pcard-desc">{p.description}</span>
            </Link>
          </li>
        ))}
      </ul>}
    </div>
  )
}
