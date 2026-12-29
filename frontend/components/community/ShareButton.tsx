"use client"

import { useState } from "react"

/** Copies the address of the page. */
export function ShareButton() {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className="hk-btn"
      onClick={() => {
        void navigator.clipboard?.writeText(window.location.href).then(() => setCopied(true))
      }}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4" />
      </svg>
      {copied ? "Link copied" : "Share"}
    </button>
  )
}
