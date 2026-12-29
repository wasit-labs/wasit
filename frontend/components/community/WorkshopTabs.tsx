"use client"

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react"
import { useSearchParams } from "next/navigation"
import { ExtLink } from "@/components/hackathon/ExtLink"
import { OutlineMenu, type OutlineEntry } from "@/components/hackathon/OutlineMenu"
import { ProjectCards } from "@/components/community/ProjectCards"
import { RISEIN_URL, WORKSHOP_TABS, type Block } from "@/lib/workshop"

const isTab = (v: string | null): v is string => WORKSHOP_TABS.some((t) => t.id === v)

/** `code` and **bold** inside a text. Anything else stays plain text: no HTML, no links. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("`") && p.endsWith("`") ? (
          <code key={i}>{p.slice(1, -1)}</code>
        ) : p.startsWith("**") && p.endsWith("**") ? (
          <strong key={i}>{p.slice(2, -2)}</strong>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}

function Blocks({ blocks }: { blocks: Block[] }): ReactNode {
  return blocks.map((b, i) => {
    switch (b.t) {
      case "p":
        return <p key={i}><Inline text={b.text} /></p>
      case "h":
        return <h3 key={i} className="hk-subhead">{b.text}</h3>
      case "ul":
        return <ul key={i}>{b.items.map((x) => <li key={x}><Inline text={x} /></li>)}</ul>
      case "ol":
        return <ol key={i}>{b.items.map((x) => <li key={x}><Inline text={x} /></li>)}</ol>
      case "notice":
        return <p key={i} className="hk-notice"><Inline text={b.text} /></p>
      case "steps":
        return (
          <ol key={i} className="hk-steps">
            {b.items.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <span><Inline text={s.text} /></span>
              </li>
            ))}
          </ol>
        )
      case "days":
        return (
          <ol key={i} className="hk-days">
            {b.items.map((d) => (
              <li key={d.title}>
                <small>{d.when}</small>
                <strong>{d.title}</strong>
                <span><Inline text={d.text} /></span>
                {d.lines && <ul>{d.lines.map((l) => <li key={l}><Inline text={l} /></li>)}</ul>}
              </li>
            ))}
          </ol>
        )
      case "links":
        return (
          <ul key={i} className="hk-linklist">
            {b.items.map((l) => (
              <li key={l.href}>
                <ExtLink href={l.href}>{l.label}</ExtLink>
                {l.note && <span> — {l.note}</span>}
              </li>
            ))}
          </ul>
        )
      case "projects":
        return <ProjectCards key={i} bestOnly={b.bestOnly} />
      case "faq":
        return (
          <dl key={i} className="hk-faq">
            {b.items.map((f) => (
              <div key={f.q}><dt>{f.q}</dt><dd><Inline text={f.a} /></dd></div>
            ))}
          </dl>
        )
    }
  })
}

/** The workshop page: tabs across the top, an outline on the left and the sections on the right. */
export function WorkshopTabs({ closed = false }: { closed?: boolean }) {
  const params = useSearchParams()
  const first = params.get("tab")
  const [tab, setTab] = useState<string>(isTab(first) ? first : WORKSHOP_TABS[0].id)
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  const listRef = useRef<HTMLDivElement | null>(null)
  const [more, setMore] = useState(false)
  const current = WORKSHOP_TABS.find((t) => t.id === tab) ?? WORKSHOP_TABS[0]
  const outline: OutlineEntry[] = current.sections.map((s) => ({ id: s.id, label: s.title }))

  // On a phone the tabs can run past the edge; show an arrow while there is more to the right.
  useEffect(() => {
    const el = listRef.current
    if (!el) return
    const check = () => setMore(el.scrollLeft + el.clientWidth < el.scrollWidth - 2)
    check()
    el.addEventListener("scroll", check, { passive: true })
    window.addEventListener("resize", check)
    return () => {
      el.removeEventListener("scroll", check)
      window.removeEventListener("resize", check)
    }
  }, [])

  function select(id: string) {
    setTab(id)
    const url = new URL(window.location.href)
    if (id === WORKSHOP_TABS[0].id) url.searchParams.delete("tab")
    else url.searchParams.set("tab", id)
    window.history.replaceState(null, "", url)
  }
  function onKey(e: React.KeyboardEvent, i: number) {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
    if (!d) return
    e.preventDefault()
    const next = WORKSHOP_TABS[(i + d + WORKSHOP_TABS.length) % WORKSHOP_TABS.length].id
    select(next)
    refs.current[next]?.focus()
  }

  return (
    <div className="hk-tabs">
      <div className="hk-tabrow">
      <div role="tablist" aria-label="Workshop" className="hk-tablist" ref={listRef}>
        {WORKSHOP_TABS.map((t, i) => (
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
          </button>
        ))}
      </div>
      {more && (
        <button
          type="button"
          className="hk-tab-next"
          aria-label="Show more tabs"
          onClick={() => listRef.current?.scrollBy({ left: 160, behavior: "smooth" })}
        >
          ›
        </button>
      )}
      </div>

      {current.wide ? (
        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="hk-wide">
          {current.sections.map((s) => (
            <section key={s.id}>
              <h2 id={s.id}>{s.title}</h2>
              <Blocks blocks={s.blocks} />
            </section>
          ))}
        </div>
      ) : (
      <div className="hk-body has-outline">
        <aside className="hk-outline">
          <OutlineMenu key={tab} entries={outline} />
        </aside>
        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="hk-panel typeset typeset-docs">
          {current.sections.map((s) => (
            <section key={s.id} className="hk-sec">
              <h2 id={s.id}>{s.title}</h2>
              {s.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="hk-sec-img" src={s.image.src} alt={s.image.alt} loading="lazy" />
              )}
              <Blocks blocks={s.blocks} />
              {s.id === "submission" ? (
                <p className="hackathon-cta">
                  {closed ? (
                    <span className="hackathon-button is-disabled" aria-disabled="true">Submissions closed</span>
                  ) : RISEIN_URL ? (
                    <a className="hackathon-button" href={RISEIN_URL} target="_blank" rel="noreferrer noopener">Submit on RiseIn ↗</a>
                  ) : (
                    <span className="hackathon-button is-disabled" aria-disabled="true">RiseIn link opens soon</span>
                  )}
                </p>
              ) : null}
            </section>
          ))}
        </div>
      </div>
      )}
    </div>
  )
}
