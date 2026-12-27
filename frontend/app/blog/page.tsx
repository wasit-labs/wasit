import type { Metadata } from "next"
import Link from "next/link"
import { BlogArt } from "@/components/blog/BlogArt"
import { BlogBrowser } from "@/components/blog/BlogBrowser"
import { FollowLinks } from "@/components/hackathon/FollowLinks"
import { BLOG_POSTS } from "@/lib/blog"

export const metadata: Metadata = {
  title: "Blog — Wasit",
  description: "Builder stories and notes on agent payments, straight from the Stellar workbench.",
}

export default function BlogPage() {
  const latest = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date))[0]

  return (
    <>
      <section className="blog-hero">
        <div>
          <p className="blog-kicker">Blog</p>
          <h1>
            Stories from
            <br />
            the builders
          </h1>
          <p className="blog-sub">Builder stories and notes on agent payments, straight from the Stellar workbench.</p>
        </div>
        <BlogArt />
      </section>

      <div className="hk-wrap">
        {latest && (
          <section className="blog-latest" aria-labelledby="latest">
            <h2 id="latest">Latest post</h2>
            <Link href={`/blog/${latest.slug}`} className="blog-feature">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={latest.cover.src} alt="" width={1600} height={640} />
              <span className="blog-feature-text">
                <span>
                  {latest.dateLabel} • {latest.topic}
                </span>
                <strong>{latest.title}</strong>
                <span>{latest.summary}</span>
                <em>Read the story →</em>
              </span>
            </Link>
          </section>
        )}
        <BlogBrowser posts={BLOG_POSTS}>
          <FollowLinks />
        </BlogBrowser>
      </div>
    </>
  )
}
