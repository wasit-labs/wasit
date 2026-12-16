"use client"

import { useNow } from "@/hooks/use-now"
import { COMMUNITY_STATUS_LABEL, communityStatus, type CommunityEvent, type CommunityStatus } from "@/lib/community"

/** Upcoming or Past. The server renders `initial`; the browser then works it out again from the visitor's clock. */
export function CommunityStatusBadge({ event, initial }: { event: Pick<CommunityEvent, "date">; initial: CommunityStatus }) {
  const now = useNow()
  const status = now === null ? initial : communityStatus(event as CommunityEvent, now)
  return (
    <span className={`hk-badge ${status === "upcoming" ? "is-upcoming" : "is-ended"}`}>
      <i aria-hidden="true" />
      {COMMUNITY_STATUS_LABEL[status]}
    </span>
  )
}
