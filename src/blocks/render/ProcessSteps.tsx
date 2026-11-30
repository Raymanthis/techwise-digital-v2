import { LifeBuoy, Search, Wrench, type LucideIcon } from 'lucide-react'

import { DeliveryTrack } from '@/components/patterns/DeliveryTrack'
import { SectionHead } from '@/components/patterns/SectionHead'
import { StepsRow } from '@/components/patterns/StepsRow'
import { fill } from '@/lib/view/copy'
import { siteCopy, siteHowWeWork, sitePage } from '@/lib/view/site'
import type { ProcessStepsBlock as ProcessStepsData } from '@/payload-types'

import { sectionHeading } from './shared'

/** Discover → build → support: one icon per position (UI, not content). */
const STEP_ICONS: LucideIcon[] = [Search, Wrench, LifeBuoy]

/**
 * SR / DT — how we work: the three steps from the How we work global, as the style guide's principles row (white)
 * or, with `layout: track`, the numbered delivery track (ink; light when the page's rhythm puts it on paper). The
 * square prev/next buttons only appear when there are more steps than fit, which three never are; the action
 * link to the How we work page (named by that page's title) takes their place top-right.
 */
export async function ProcessStepsBlock({ block }: { block: ProcessStepsData }) {
  const [hww, page, copy] = await Promise.all([siteHowWeWork(), sitePage('/how-we-work'), siteCopy()])
  const steps = (hww.steps ?? []).filter((s) => s.title)
  if (!steps.length) return null

  const head = sectionHeading(block)
  const headingId = block.id ? `steps-${block.id}` : undefined
  return (
    <section className={block.layout === 'track' ? 'surface-ink' : 'surface-white'} aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && (
          <SectionHead
            {...head}
            intro={block.intro}
            id={headingId}
            action={page ? { label: page.title, href: '/how-we-work' } : null}
            className="mb-14 lg:mb-20"
          />
        )}
        {block.layout === 'track' ? (
          <DeliveryTrack steps={steps.map((s, i) => ({ key: s.id ?? String(i), title: s.title, body: s.summary }))} />
        ) : (
          <StepsRow
            items={steps.map((s, i) => {
              const Icon = STEP_ICONS[i] ?? Wrench
              return { key: s.id ?? String(i), icon: <Icon />, label: fill(copy.labels?.step, { n: i + 1 }) ?? '', title: s.title, body: s.summary }
            })}
          />
        )}
      </div>
    </section>
  )
}
