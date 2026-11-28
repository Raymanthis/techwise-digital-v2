import { LifeBuoy, Search, Wrench, type LucideIcon } from 'lucide-react'

import { SectionHead } from '@/components/patterns/SectionHead'
import { StepsRow } from '@/components/patterns/StepsRow'
import { siteHowWeWork, sitePage } from '@/lib/view/site'
import type { ProcessStepsBlock as ProcessStepsData } from '@/payload-types'

/** Discover → build → support: one icon per position (UI, not content). */
const STEP_ICONS: LucideIcon[] = [Search, Wrench, LifeBuoy]

/**
 * How we work (white): the style guide's principles row with the three steps from the How we work global. The
 * square prev/next buttons only appear when there are more steps than fit, which three never are; the action
 * link to the How we work page (named by that page's title) takes their place top-right.
 */
export async function ProcessStepsBlock({ block }: { block: ProcessStepsData }) {
  const [hww, page] = await Promise.all([siteHowWeWork(), sitePage('/how-we-work')])
  const steps = (hww.steps ?? []).filter((s) => s.title)
  if (!steps.length) return null

  const headingId = block.id ? `steps-${block.id}` : undefined
  return (
    <section className="surface-white" aria-labelledby={block.heading ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {block.heading && (
          <SectionHead
            heading={block.heading}
            intro={block.intro}
            id={headingId}
            action={page ? { label: page.title, href: '/how-we-work' } : null}
            className="mb-14 lg:mb-20"
          />
        )}
        <StepsRow
          items={steps.map((s, i) => {
            const Icon = STEP_ICONS[i] ?? Wrench
            return { key: s.id ?? String(i), icon: <Icon />, label: `Step ${i + 1}`, title: s.title, body: s.summary }
          })}
        />
      </div>
    </section>
  )
}
