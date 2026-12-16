"use client"

import Link from "next/link"
import { useEffect, useState, type ReactNode } from "react"
import { useNow } from "@/hooks/use-now"
import { communityStatus, type CommunityEvent, type CommunityStatus } from "@/lib/community"

type Item = CommunityEvent & { initialStatus: CommunityStatus }
type Slide = { src: string; href: string; alt: string }

const EVERY_MS = 6000

/**
 * The top of /community: the usual words on the left, and on the right a carousel of the pictures of the
 * event that is live right now (or else the next one), in place of the illustration. Each picture is a link;
 * the dots below pick one, the carousel moves on by itself and stops while the pointer or focus is on it
 * (and for visitors who ask for less motion). Live or not is worked out from the visitor's clock (the server
 * renders the build-time state first). With no live or upcoming event, the illustration is shown.
 */
export function CommunityHero({ items, illustration }: { items: Item[]; illustration: ReactNode }) {
  const now = useNow()
  const rows = items.map((e) => ({ e, status: now === null ? e.initialStatus : communityStatus(e, now) }))
  const pick = rows.find((r) => r.status === "live" && r.e.image && r.e.page) ?? rows.find((r) => r.status === "upcoming" && r.e.image && r.e.page)
  const live = pick?.status === "live"
  const slides: Slide[] = pick && pick.e.page && pick.e.image ? [{ src: pick.e.image, href: pick.e.page, alt: pick.e.name }, ...(pick.e.slides ?? [])] : []

  return (
    <section className={`hk-hero${pick ? " hk-hero-event" : ""}`}>
      {!pick && illustration}
      <div className="hk-hero-in">
        <div className="hk-hero-text">
          <h1>Connect beyond code.</h1>
          <p className="hk-hero-sub">
            Meet developers, exchange ideas, and grow together through workshops, meetups, and community events hosted by Wasit Labs.
          </p>
        </div>
        {pick && slides.length > 0 && <Carousel slides={slides} live={live} label={live ? "Live now" : "Up next"} name={pick.e.name} />}
      </div>
    </section>
  )
}

function Carousel({ slides, live, label, name }: { slides: Slide[]; live: boolean; label: string; name: string }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const many = slides.length > 1

  useEffect(() => {
    if (!many || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), EVERY_MS)
    return () => window.clearInterval(id)
  }, [many, paused, slides.length])

  return (
    <div
      className={`hk-hero-feature${live ? " is-live" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${label}: ${name}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hk-hero-banner" aria-live={paused ? "polite" : "off"}>
        {slides.map((s, i) => (
          <Link key={s.src} href={s.href} className={`hk-slide${i === index ? " is-on" : ""}`} aria-hidden={i !== index} tabIndex={i === index ? 0 : -1} aria-label={`${s.alt}. Open the page.`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt="" />
          </Link>
        ))}
      </div>
      {many && (
        <div className="hk-dots" role="group" aria-label="Choose a picture">
          {slides.map((s, i) => (
            <button key={s.src} type="button" className={i === index ? "is-on" : ""} aria-label={`Show picture ${i + 1} of ${slides.length}`} aria-current={i === index} onClick={() => setIndex(i)} />
          ))}
        </div>
      )}
    </div>
  )
}
