import type { ReactNode } from 'react'

import { GroupTiles } from '@/components/patterns/GroupTiles'
import { IndexColumns } from '@/components/patterns/IndexColumns'
import { SectionHead } from '@/components/patterns/SectionHead'
import { ServiceGrid } from '@/components/patterns/ServiceGrid'
import { fill, label } from '@/lib/view/copy'
import { toImage } from '@/lib/view/image'
import { OPTIONS } from '@/lib/view/options'
import { siteCopy, siteIndustries, sitePlatforms, siteServices } from '@/lib/view/site'
import type { CollectionIndexBlock as CollectionIndexData, Platform } from '@/payload-types'

import { companyIndexBody } from './CompanyIndex'
import { sectionHeading } from './shared'

const parentId = (p: Platform) => (typeof p.parent === 'object' && p.parent ? p.parent.id : (p.parent ?? null))

/**
 * A hub's directory, grouped, each group anchored by its value (`#managed-services`) for the opener's jump list.
 * - services, `cards`: CG · grouped — service cards under each group with the filter by need (the Services hub's
 *   signature); `index`: ruled lists.
 * - platforms, `index`: IX — ruled columns per family, children on elbows; `cards`/`tiles`: group tiles.
 * - industries, `tiles`: GT — group rows of tiles, each group's one photo beside its name; `index`: ruled columns.
 * Other collections are drawn by their own hubs, not here.
 */
export async function CollectionIndexBlock({ block }: { block: CollectionIndexData }) {
  const copy = await siteCopy()
  const hubs = copy.hubs ?? {}
  const head = sectionHeading(block)
  const headingId = block.id ? `index-${block.id}` : undefined
  const layout = block.layout ?? 'cards'

  let body: ReactNode = null
  if (block.collection === 'services') {
    const services = await siteServices()
    const groups = OPTIONS.serviceGroup
      .map((g) => ({ key: g.value, id: g.value, label: g.label, rows: services.filter((s) => s.group === g.value) }))
      .filter((g) => g.rows.length)
    if (!groups.length) return null
    body =
      layout === 'index' ? (
        <IndexColumns
          groups={groups.map((g) => ({ key: g.key, id: g.id, label: g.label, items: g.rows.map((s) => ({ key: s.id, href: `/services/${s.slug}`, icon: s.icon, title: s.title, line: s.navSummary })) }))}
        />
      ) : (
        <ServiceGrid
          groups={groups.map((g) => ({
            key: g.key,
            id: g.id,
            label: g.label,
            services: g.rows.map((s) => ({ slug: s.slug, title: s.title, line: s.navSummary, outcome: s.outcome, icon: s.icon, image: toImage(s.image, 'card'), needs: s.needs ?? [] })),
          }))}
          needs={block.showFilters === false ? [] : OPTIONS.serviceNeed}
          labels={{ filter: label(hubs.filterLabel), all: label(hubs.filterAll), result: label(hubs.filterResult), count: label(hubs.countServices) }}
        />
      )
  } else if (block.collection === 'platforms') {
    const platforms = await sitePlatforms()
    const families = OPTIONS.platformFamily
      .map((f) => {
        const inFamily = platforms.filter((p) => p.family === f.value)
        const ids = new Set(inFamily.map((p) => p.id))
        const tops = inFamily.filter((p) => !parentId(p) || !ids.has(parentId(p)!))
        return { ...f, all: inFamily, tops: tops.map((p) => ({ platform: p, children: inFamily.filter((c) => parentId(c) === p.id) })) }
      })
      .filter((f) => f.all.length)
    if (!families.length) return null
    const item = (p: Platform) => ({ key: p.id, href: `/platforms/${p.slug}`, icon: p.icon, title: p.title, line: p.navSummary })
    body =
      layout === 'index' ? (
        <IndexColumns groups={families.map((f) => ({ key: f.value, id: f.value, label: f.label, items: f.tops.map(({ platform, children }) => ({ ...item(platform), children: children.map(item) })) }))} />
      ) : (
        <GroupTiles
          groups={families.map((f) => ({ key: f.value, id: f.value, label: f.label, count: fill(hubs.countPlatforms, { n: f.all.length }), tiles: f.all.map(item) }))}
        />
      )
  } else if (block.collection === 'industries') {
    const industries = await siteIndustries()
    const groups = OPTIONS.industryGroup.map((g) => ({ ...g, rows: industries.filter((i) => i.group === g.value) })).filter((g) => g.rows.length)
    if (!groups.length) return null
    body =
      layout === 'index' ? (
        <IndexColumns groups={groups.map((g) => ({ key: g.value, id: g.value, label: g.label, items: g.rows.map((i) => ({ key: i.id, href: `/industries/${i.slug}`, icon: i.icon, title: i.title })) }))} />
      ) : (
        <GroupTiles
          variant="photo"
          groups={groups.map((g) => ({
            key: g.value,
            id: g.value,
            label: g.label,
            count: fill(hubs.countIndustries, { n: g.rows.length }),
            image: g.rows.map((i) => toImage(i.image, 'card')).find(Boolean) ?? null,
            tiles: g.rows.map((i) => ({ key: i.id, href: `/industries/${i.slug}`, icon: i.icon, title: i.title, line: i.summary })),
          }))}
        />
      )
  } else if (block.collection === 'case-studies' || block.collection === 'roles') {
    body = await companyIndexBody(block)
  }
  if (!body) return null

  return (
    <section className="surface-paper" aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && <SectionHead {...head} intro={block.intro} id={headingId} className="mb-12 lg:mb-16" />}
        {body}
      </div>
    </section>
  )
}
