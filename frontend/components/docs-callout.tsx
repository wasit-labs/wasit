"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { BadgeAlertIcon, type BadgeAlertIconHandle } from "@/components/icons/badge-alert"

/**
 * A warning box for the docs. A blockquote whose first line is `[!WARNING]`
 * (GitHub's alert syntax, which GitHub renders with its own icon) is drawn
 * here, so a reader sees the warning before the text. The icon is the
 * lucide-animated "badge-alert" (MIT); it shakes once when the box appears
 * and again on hover.
 */
export function DocsCallout({ children }: { children: ReactNode }) {
  const icon = useRef<BadgeAlertIconHandle>(null)
  useEffect(() => {
    icon.current?.startAnimation()
  }, [])
  return (
    <aside
      role="note"
      aria-label="Warning"
      className="docs-callout my-6 rounded-lg border border-amber-500/50 bg-amber-500/10 p-4"
      onMouseEnter={() => icon.current?.startAnimation()}
      onMouseLeave={() => icon.current?.stopAnimation()}
    >
      <div className="mb-2 flex items-center gap-2 font-semibold text-amber-600 dark:text-amber-400">
        <BadgeAlertIcon ref={icon} size={22} aria-hidden="true" />
        <span>Warning</span>
      </div>
      <div className="docs-callout-body [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">{children}</div>
    </aside>
  )
}
