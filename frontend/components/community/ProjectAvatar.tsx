/** A project's logo, or a plain profile icon while it has none. */
export function ProjectAvatar({ logo, large }: { logo?: string; large?: boolean }) {
  return (
    <span className={large ? "hk-avatar is-large" : "hk-avatar"}>
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo} alt="" />
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
          <circle cx="12" cy="9" r="3.6" />
          <path d="M5 19.5c1.4-3.3 4-4.8 7-4.8s5.6 1.5 7 4.8" />
        </svg>
      )}
    </span>
  )
}
