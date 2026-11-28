import { ProblemList } from '@/components/patterns/ProblemList'
import { SectionHead } from '@/components/patterns/SectionHead'
import { LucideIcon } from '@/components/ui/LucideIcon'
import { listProblems } from '@/lib/cms'
import { sitePlatforms, siteServices } from '@/lib/view/site'

import { sectionHeading } from './shared'
import type { ProblemRowsBlock as ProblemRowsData } from '@/payload-types'

/**
 * "Sound familiar?" (paper): the problem rows from the style guide, each with the fix's own icon. A problem
 * without a fix is not shown (it would lead nowhere).
 */
export async function ProblemRowsBlock({ block }: { block: ProblemRowsData }) {
  const [problems, services, platforms] = await Promise.all([listProblems({ home: true, limit: block.limit ?? 6 }), siteServices(), sitePlatforms()])
  const items = problems.flatMap((p) => {
    if (!p.fix) return []
    const { kind, slug, title, href } = p.fix
    const icon = (kind === 'service' ? services.find((s) => s.slug === slug)?.icon : platforms.find((x) => x.slug === slug)?.icon) ?? null
    return [{ key: p.id, statement: p.statement, href, fix: title, icon: <LucideIcon icon={icon} size={14} strokeWidth={2} /> }]
  })
  if (!items.length) return null

  const head = sectionHeading(block)
  const headingId = block.id ? `problems-${block.id}` : undefined
  return (
    <section className="surface-paper" aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && <SectionHead {...head} id={headingId} className="mb-10 lg:mb-14" />}
        <ProblemList items={items} />
      </div>
    </section>
  )
}
