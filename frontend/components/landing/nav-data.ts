/** What the landing navbar links to, in one place for the desktop bar and the phone menu. */

export const ABOUT_ITEMS = [
  {
    label: "Blog",
    text: "Builder stories and notes on agent payments, straight from the Stellar workbench.",
    href: "/blog",
    external: false,
  },
] as const

export const ECOSYSTEM_ITEMS = [
  {
    label: "Hackathons",
    text: "Explore builder challenges, competitions, and opportunities.",
    href: "/hackathon",
    external: false,
  },
  {
    label: "Community",
    text: "Connect with builders and contributors across the ecosystem.",
    href: "/community",
    external: false,
  },
] as const

export interface MenuChild {
  readonly label: string
  readonly text: string
  readonly href: string
  readonly external: boolean
}

export interface MenuItem {
  readonly label: string
  readonly href?: string
  /** An item with children opens a second panel, with a way back. */
  readonly children?: readonly MenuChild[]
}

/**
 * The phone menu's top level. `base` is "" on the landing page (its own sections)
 * and "/" on the other pages (the landing page's sections), as the desktop bar does.
 */
export function menuItems(base: "" | "/"): MenuItem[] {
  return [
    { label: "About", children: ABOUT_ITEMS },
    { label: "Products", href: `${base}#products` },
    { label: "Ecosystem", children: ECOSYSTEM_ITEMS },
    { label: "Developers", href: `${base}#developers` },
    { label: "Contact", href: `${base}#contact` },
  ]
}
