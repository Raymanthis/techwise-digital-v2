import Link from 'next/link'

import { SectionHead } from '@/components/patterns/SectionHead'
import { Prompt } from '@/components/ui/Button'
import { LucideIcon } from '@/components/ui/LucideIcon'
import { OPTIONS } from '@/lib/view/options'
import { siteIndustries, siteMegaMenus } from '@/lib/view/site'
import type { IndustryRailBlock as IndustryRailData } from '@/payload-types'

import { sectionHeading } from './shared'

/**
 * Industries (ink) — new pattern, the reference is silent: the three sector groups side by side from 1024 px
 * (stacked below), each a caps label over ruled rows of icon, sector and the prompt. No photos: most sectors have
 * none, and a rail of some photos and some gaps would look unfinished.
 */
export async function IndustryRailBlock({ block }: { block: IndustryRailData }) {
  const [industries, megas] = await Promise.all([siteIndustries(), siteMegaMenus()])
  const groups = OPTIONS.industryGroup.map((g) => ({ ...g, rows: industries.filter((i) => i.group === g.value) })).filter((g) => g.rows.length)
  if (!groups.length) return null

  const hub = megas.find((m) => m.kind === 'industries')
  const head = sectionHeading(block)
  const headingId = block.id ? `industries-${block.id}` : undefined
  return (
    <section className="surface-ink" aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && (
          <SectionHead {...head} id={headingId} action={hub ? { label: hub.hubLabel, href: hub.hubHref } : null} className="mb-12 lg:mb-16" />
        )}
        <div className={`grid gap-x-10 gap-y-12 ${groups.length >= 3 ? 'lg:grid-cols-3' : groups.length === 2 ? 'md:grid-cols-2' : ''}`}>
          {groups.map((g) => (
            <div key={g.value} className="min-w-0">
              <h3 className="caps-micro muted mb-4">{g.label}</h3>
              <ul className="border-t hairline">
                {g.rows.map((i) => (
                  <li key={i.id} className="border-b hairline">
                    <Link href={`/industries/${i.slug}`} className="index-row" data-nav-name={i.title}>
                      <span className="index-tile" aria-hidden>
                        <LucideIcon icon={i.icon} size={15} strokeWidth={2} />
                      </span>
                      <span className="text-[16px] font-medium leading-snug">{i.title}</span>
                      <Prompt />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
