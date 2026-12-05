"use client"

import Link from "next/link"
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { GITHUB_URL, TELEGRAM_PATH, TELEGRAM_URL, X_URL } from "@/lib/social"
import { menuItems, type MenuChild } from "./nav-data"
import "./MobileMenu.css"

/**
 * The navbar's menu on a phone (up to 860px wide; the desktop bar shows its links
 * from there up). It follows React Bits' Staggered Menu: a full-height panel
 * slides in over two coloured layers that arrive a beat earlier, and the items
 * rise one after another. An item with children (Ecosystem) opens a second panel
 * with a way back ("‹ Menu"), as the stellar.org menu does. Built on `motion`,
 * which the site already uses, so there is no new dependency.
 *
 * It is drawn into <body>: the navbar slides away with a CSS transform, which
 * would otherwise carry a fixed panel with it. `base` is "" on the landing page
 * and "/" elsewhere (see menuItems).
 */
export function MobileMenu({ base }: { base: "" | "/" }) {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState<string | null>(null)
  // false while rendering on the server, true in the browser: the panel is drawn into <body>.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
  const reduce = useReducedMotion()
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const items = menuItems(base)
  const sub = items.find((item) => item.label === view)

  const close = useCallback(() => {
    setOpen(false)
    setView(null)
    trigger.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const wide = window.matchMedia("(min-width: 861px)")
    const onWide = () => wide.matches && close()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close()
        return
      }
      if (event.key !== "Tab" || !panel.current) return
      const focusable = Array.from(
        panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      )
      if (focusable.length === 0) return
      const first = focusable[0]!
      const last = focusable[focusable.length - 1]!
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    wide.addEventListener("change", onWide)
    document.addEventListener("keydown", onKey)
    panel.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = previous
      wide.removeEventListener("change", onWide)
      document.removeEventListener("keydown", onKey)
    }
  }, [open, close])

  const move = reduce ? { duration: 0 } : undefined
  const rise = (index: number) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { y: 36, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { delay: 0.32 + index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
        }

  const child = (item: MenuChild, index: number) => {
    const body = (
      <>
        <strong>
          {item.label}
          {item.external && <span aria-hidden="true"> ↗</span>}
        </strong>
        <small>{item.text}</small>
      </>
    )
    return (
      <motion.li key={item.label} {...rise(index)}>
        {item.external ? (
          <a href={item.href} target="_blank" rel="noreferrer noopener" onClick={close}>
            {body}
          </a>
        ) : (
          <Link href={item.href} onClick={close}>
            {body}
          </Link>
        )}
      </motion.li>
    )
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="lp-icon-btn lp-mm-btn"
        aria-label="Open the menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div className="lp-mm" role="dialog" aria-modal="true" aria-label="Menu">
                {[0, 1].map((layer) => (
                  <motion.div
                    key={layer}
                    aria-hidden="true"
                    className={`lp-mm-layer lp-mm-layer-${layer}`}
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={move ?? { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: layer * 0.07 }}
                  />
                ))}
                <motion.div
                  ref={panel}
                  className="lp-mm-panel"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={move ?? { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.14 }}
                >
                  <div className="lp-mm-bar">
                    {sub ? (
                      <button type="button" className="lp-mm-back" onClick={() => setView(null)}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m15 6-6 6 6 6" />
                        </svg>
                        Menu
                      </button>
                    ) : (
                      <span className="lp-mm-title">Menu</span>
                    )}
                    <button type="button" className="lp-mm-close" onClick={close}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6 6 18" />
                      </svg>
                      Close
                    </button>
                  </div>
                  <div className="lp-mm-body" key={sub ? sub.label : "root"}>
                    {sub?.children ? (
                      <>
                        <motion.p className="lp-mm-kicker" {...rise(0)}>
                          {sub.label}
                        </motion.p>
                        <ul className="lp-mm-list">{sub.children.map((item, index) => child(item, index + 1))}</ul>
                        <hr className="lp-mm-rule" />
                        <motion.div className="lp-mm-follow" {...rise(sub.children.length + 1)}>
                          <span>Follow us:</span>
                          <a href={TELEGRAM_URL} aria-label="Telegram" target="_blank" rel="noreferrer noopener">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={TELEGRAM_PATH} /></svg>
                          </a>
                          <a href={GITHUB_URL} aria-label="GitHub" target="_blank" rel="noreferrer noopener">
                            <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
                          </a>
                          <a href={X_URL} aria-label="X" target="_blank" rel="noreferrer noopener">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                          </a>
                        </motion.div>
                      </>
                    ) : (
                      <ul className="lp-mm-list lp-mm-root">
                        {items.map((item, index) => (
                          <motion.li key={item.label} {...rise(index)}>
                            {item.children ? (
                              <button type="button" onClick={() => setView(item.label)} aria-haspopup="true">
                                <span>{item.label}</span>
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 6 6 6-6 6" />
                                </svg>
                              </button>
                            ) : base === "" ? (
                              <a href={item.href} onClick={close}>
                                <span>{item.label}</span>
                              </a>
                            ) : (
                              <Link href={item.href!} onClick={close}>
                                <span>{item.label}</span>
                              </Link>
                            )}
                          </motion.li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  )
}
