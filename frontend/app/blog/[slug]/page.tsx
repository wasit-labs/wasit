import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BLOG_POSTS } from "@/lib/blog"

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

async function find(params: Promise<{ slug: string }>) {
  const { slug } = await params
  return BLOG_POSTS.find((post) => post.slug === slug)
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await find(params)
  return post ? { title: `${post.title} — Wasit`, description: post.summary } : {}
}

/** Turns [words](address) inside a paragraph into links. */
function rich(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!link) return part
    const [, words, href] = link
    return href.startsWith("/") ? (
      <Link key={i} href={href}>{words}</Link>
    ) : (
      <a key={i} href={href} target="_blank" rel="noreferrer noopener">{words}</a>
    )
  })
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await find(params)
  if (!post) notFound()

  return (
    <article className="blog-post">
      <p className="blog-crumb">
        <Link href="/blog">Blog</Link> / {post.topic}
      </p>
      <h1>{post.title}</h1>
      <aside className="blog-meta">
        <p>
          <span>Publishing date</span>
          <time dateTime={post.date}>{post.dateLabel}</time>
        </p>
        <p>
          <span>Author</span>
          {post.author}
        </p>
      </aside>
      <div className="blog-body">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={post.cover.src} alt={post.cover.alt} width={1600} height={640} />
      {post.body.map((block, i) => {
        if (block.t === "h") return <h2 key={i}>{block.text}</h2>
        if (block.t === "img")
          return (
            <figure key={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={block.src} alt={block.alt} loading="lazy" />
              {block.caption && <figcaption>{block.caption}</figcaption>}
            </figure>
          )
        if (block.t === "youtube")
          return (
            <iframe
              key={i}
              className="blog-video"
              src={`https://www.youtube-nocookie.com/embed/${block.id}`}
              title={block.title}
              loading="lazy"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )
        if (block.t === "quote")
          return (
            <blockquote key={i}>
              “{block.text}”
              <cite>
                <a href={block.href} target="_blank" rel="noreferrer noopener">{block.by}</a>
              </cite>
            </blockquote>
          )
        return <p key={i}>{rich(block.text)}</p>
      })}
      </div>
    </article>
  )
}
