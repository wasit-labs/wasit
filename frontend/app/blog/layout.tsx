import type { ReactNode } from "react"
import { InfoShell } from "@/components/InfoShell"
import "../hackathon/hackathon.css"
import "./blog.css"

export default function Layout({ children }: { children: ReactNode }) {
  return <InfoShell>{children}</InfoShell>
}
