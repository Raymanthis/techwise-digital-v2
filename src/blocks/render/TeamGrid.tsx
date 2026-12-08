import { RuledGrid } from '@/components/patterns/RuledGrid'
import { SectionHead } from '@/components/patterns/SectionHead'
import { blockAnchor } from '@/lib/view/anchor'
import { siteTeam } from '@/lib/view/company'
import type { TeamGridBlock as Data } from '@/payload-types'

/**
 * RG · pairs — the team: each person's name at h3 with their role and short bio under it, two across (an odd count
 * runs the last one full width). No photos: not every member has one, and a grid never mixes photos with gaps.
 * Sample people are staging-only.
 */
export async function TeamGridBlock({ block }: { block: Data }) {
  const team = await siteTeam()
  if (!team.length) return null
  const headingId = block.id ? `team-${block.id}` : undefined
  return (
    <section className="surface-paper" id={blockAnchor(block)} aria-labelledby={block.heading ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {block.heading && <SectionHead heading={block.heading} intro={block.intro} id={headingId} className="mb-12 lg:mb-16" />}
        <RuledGrid variant="pairs" items={team.map((m) => ({ key: String(m.id), title: m.name, line: [m.role, m.bio].filter(Boolean).join('. ') }))} />
      </div>
    </section>
  )
}
