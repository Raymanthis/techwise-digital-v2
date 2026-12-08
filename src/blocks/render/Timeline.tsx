import { DeliveryTrack } from '@/components/patterns/DeliveryTrack'
import { SectionHead } from '@/components/patterns/SectionHead'
import { blockAnchor } from '@/lib/view/anchor'
import { isStaging } from '@/lib/site-mode'
import type { TimelineBlock as Data } from '@/payload-types'

/**
 * DT · light — the company's milestones as numbered squares on a track, the year as each step's label line.
 * Entries still flagged Sample are shown on staging only; on the live site they are left out (and with none left the
 * band is not drawn).
 */
export function TimelineBlock({ block }: { block: Data }) {
  const items = (block.items ?? []).filter((i) => i.title?.trim() && i.year?.trim() && (isStaging() || i.isSample === false))
  if (!items.length) return null
  const headingId = block.id ? `timeline-${block.id}` : undefined
  return (
    <section className="surface-paper" id={blockAnchor(block)} aria-labelledby={block.heading ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {block.heading && <SectionHead heading={block.heading} id={headingId} className="mb-12 lg:mb-16" />}
        <DeliveryTrack steps={items.map((i, n) => ({ key: i.id ?? String(n), title: `${i.year} · ${i.title}`, body: i.body }))} />
      </div>
    </section>
  )
}
