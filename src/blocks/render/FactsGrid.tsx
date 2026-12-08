import { RuledGrid } from '@/components/patterns/RuledGrid'
import { SectionHead } from '@/components/patterns/SectionHead'
import { blockAnchor } from '@/lib/view/anchor'
import type { FactsGridBlock as Data } from '@/payload-types'

/** RG · index — short facts under hairlines (About's "the facts"): a title each and an optional line. */
export function FactsGridBlock({ block }: { block: Data }) {
  const items = (block.items ?? []).filter((i) => i.title?.trim()).map((i, n) => ({ key: i.id ?? String(n), title: i.title, line: i.line }))
  if (!items.length) return null
  const headingId = block.id ? `facts-${block.id}` : undefined
  return (
    <section className="surface-paper" id={blockAnchor(block)} aria-labelledby={block.heading ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {block.heading && <SectionHead heading={block.heading} id={headingId} className="mb-12 lg:mb-16" />}
        <RuledGrid items={items} />
      </div>
    </section>
  )
}
