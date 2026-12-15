"use client"

import Link from "next/link"
import { ExtLink } from "@/components/hackathon/ExtLink"

/**
 * Plain text with [label](href) links and **bold** words. Only a path on this site ("/docs/..."), an https URL, an anchor
 * on this page ("#rules") or a tab of the event page ("tab:ideas", needs onTab) becomes a link; any other href is shown as plain text, so text from the content file can never produce a javascript: or http: link.
 */
export function RichText({ text, onTab }: { text: string; onTab?: (tab: string) => void }) {
  const parts: React.ReactNode[] = []
  const re = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const [whole, code, bold, label, href] = m
    if (code !== undefined) parts.push(<code key={m.index}>{code}</code>)
    else if (bold !== undefined) parts.push(<strong key={m.index}>{bold}</strong>)
    else if (href.startsWith("tab:") && onTab)
      parts.push(
        <a
          key={m.index}
          href={`?tab=${href.slice(4)}`}
          onClick={(e) => {
            e.preventDefault()
            onTab(href.slice(4))
          }}
        >
          {label}
        </a>,
      )
    else if (href.startsWith("#") && /^#[a-z0-9-]+$/.test(href)) parts.push(<a key={m.index} href={href}>{label}</a>)
    else if (href.startsWith("/") && !href.startsWith("//")) parts.push(<Link key={m.index} href={href}>{label}</Link>)
    else if (href.startsWith("https://")) parts.push(<ExtLink key={m.index} href={href}>{label}</ExtLink>)
    else parts.push(whole)
    last = m.index + whole.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}
