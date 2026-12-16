import type { Metadata } from "next"
import { FollowLinks } from "@/components/hackathon/FollowLinks"
import { CommunityBrowser } from "@/components/community/CommunityBrowser"
import { CommunityHero } from "@/components/community/CommunityHero"
import { CommunityIllustration } from "@/components/hackathon/illustration"
import { COMMUNITY_EVENTS, communityStatusAtBuild } from "@/lib/community"
import "../hackathon/hackathon.css"

export const metadata: Metadata = {
  title: "Community — Wasit",
  description: "Workshops, meetups and community events hosted by Wasit Labs.",
}

export default function CommunityPage() {
  const items = COMMUNITY_EVENTS.map((e) => ({ ...e, initialStatus: communityStatusAtBuild(e) }))

  return (
    <>
      <CommunityHero items={items} illustration={<CommunityIllustration />} />

      <div className="hk-wrap">
        <CommunityBrowser items={items}>
          <FollowLinks />
        </CommunityBrowser>
      </div>
    </>
  )
}
