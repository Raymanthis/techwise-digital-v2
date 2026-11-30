import { IndexColumns, type IndexItem } from '@/components/patterns/IndexColumns'
import { SectionHead } from '@/components/patterns/SectionHead'
import { OPTIONS } from '@/lib/view/options'
import { siteMegaMenus, sitePlatforms } from '@/lib/view/site'
import type { Platform, PlatformRowBlock as PlatformRowData } from '@/payload-types'

import { sectionHeading } from './shared'

const indexItem = (p: Platform): IndexItem => ({ key: p.id, href: `/platforms/${p.slug}`, icon: p.icon, title: p.title, line: p.navSummary })

const parentId = (p: Platform) => (typeof p.parent === 'object' && p.parent ? p.parent.id : (p.parent ?? null))

/**
 * Platforms (paper) — new pattern, the reference is silent: one ruled column per product family under its caps
 * label. Each row is a 28 px icon tile, the product and its one-line summary; the prompt chip arrives on hover.
 * Products that belong to another (Power Apps, Power BI under Power Platform) sit indented beneath it on a
 * hairline elbow.
 */
export async function PlatformRowBlock({ block }: { block: PlatformRowData }) {
  const [platforms, megas] = await Promise.all([sitePlatforms(), siteMegaMenus()])
  const families = OPTIONS.platformFamily
    .map((f) => {
      const inFamily = platforms.filter((p) => p.family === f.value)
      const ids = new Set(inFamily.map((p) => p.id))
      const tops = inFamily.filter((p) => !parentId(p) || !ids.has(parentId(p)!))
      return { ...f, rows: tops.map((p) => ({ platform: p, children: inFamily.filter((c) => parentId(c) === p.id) })) }
    })
    .filter((f) => f.rows.length)
  if (!families.length) return null

  const hub = megas.find((m) => m.kind === 'platforms')
  const head = sectionHeading(block)
  const headingId = block.id ? `platforms-${block.id}` : undefined
  return (
    <section className="surface-paper" aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && (
          <SectionHead {...head} id={headingId} action={hub ? { label: hub.hubLabel, href: hub.hubHref } : null} className="mb-12 lg:mb-16" />
        )}
        <IndexColumns
          groups={families.map((f) => ({
            key: f.value,
            label: f.label,
            items: f.rows.map(({ platform, children }) => ({
              ...indexItem(platform),
              children: children.map(indexItem),
            })),
          }))}
        />
      </div>
    </section>
  )
}
