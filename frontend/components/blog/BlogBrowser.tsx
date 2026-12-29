"use client"

import Link from "next/link"
import { useMemo, useState, type ReactNode } from "react"
import { Check, Group } from "@/components/hackathon/filters"
import GlideSelect from "@/components/ui/GlideSelect"
import type { BlogPost } from "@/lib/blog"

type Sort = "newest" | "oldest"

/** The list of posts: the same layout as the community list, filtered by topic and searched. */
export function BlogBrowser({ posts, children }: { posts: BlogPost[]; children?: ReactNode }) {
  const [picked, setPicked] = useState<string[]>([])
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<Sort>("newest")

  const topics = useMemo(() => [...new Set(posts.map((p) => p.topic))], [posts])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts
      .filter((p) => picked.length === 0 || picked.includes(p.topic))
      .filter((p) => !q || `${p.title} ${p.summary} ${p.topic}`.toLowerCase().includes(q))
      .sort((a, b) => (sort === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)))
  }, [posts, picked, query, sort])

  return (
    <div className="hk-layout">
      <aside className="hk-side" aria-label="Filters">
        <h2 className="hk-side-title">Filter by</h2>
        <Group title="Topic">
          {topics.map((t) => (
            <Check
              key={t}
              label={t}
              count={posts.filter((p) => p.topic === t).length}
              checked={picked.includes(t)}
              onChange={() => setPicked((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]))}
            />
          ))}
        </Group>
        {children}
      </aside>

      <section className="hk-main">
        <div className="hk-bar">
          <label className="hk-search">
            <span className="sr-only">Search posts</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <div className="hk-sort">
            <GlideSelect
              ariaLabel="Sort by"
              value={sort}
              onChange={(v) => setSort(v as Sort)}
              options={[
                { value: "newest", label: "Newest first" },
                { value: "oldest", label: "Oldest first" },
              ]}
              size="lg"
              align="right"
              flip={false}
              radius={8}
              menuWidth={190}
              accentColor="#2a8dff"
              surfaceColor="var(--bg)"
              highlightColor="color-mix(in srgb, var(--fg) 9%, var(--bg))"
              textColor="var(--fg)"
            />
          </div>
        </div>

        <p className="hk-count" aria-live="polite">
          {visible.length} {visible.length === 1 ? "Result" : "Results"}
        </p>

        {visible.length === 0 ? (
          <p className="hk-empty">No posts match these filters.</p>
        ) : (
          <ul className="hk-grid">
            {visible.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="hk-card">
                  <span className="hk-cover is-image blog-thumb">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="hk-cover-img" src={post.cover.src} alt="" loading="lazy" />
                  </span>
                  <span className="hk-card-meta">
                    {post.dateLabel} • {post.topic}
                  </span>
                  <strong>{post.title}</strong>
                  <span className="hk-card-desc">{post.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
