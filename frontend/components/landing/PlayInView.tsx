"use client"

import { useEffect } from "react"

/**
 * The product tiles (ProductBento) play their picture under :hover. A phone has
 * no hover, so there the pictures never moved. On a device that cannot hover,
 * this gives a tile the class `is-live` while at least 60% of it is on screen
 * (the same CSS runs under `.is-live`), and takes it away when it leaves, so it
 * plays again the next time it is scrolled to. A tap on a tile also replays it
 * before the link opens. Nothing changes where a pointer can hover, and nothing
 * moves for reduced motion (the CSS already stops those animations).
 */
export function PlayInView() {
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const tiles = Array.from(document.querySelectorAll<HTMLElement>(".lp-pb"))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("is-live", entry.isIntersecting)
        }
      },
      { threshold: 0.6 },
    )
    const replay = (event: Event) => {
      const tile = event.currentTarget as HTMLElement
      tile.classList.remove("is-live")
      void tile.offsetWidth
      tile.classList.add("is-live")
    }
    for (const tile of tiles) {
      observer.observe(tile)
      tile.addEventListener("touchstart", replay, { passive: true })
    }
    return () => {
      observer.disconnect()
      for (const tile of tiles) tile.removeEventListener("touchstart", replay)
    }
  }, [])

  return null
}
