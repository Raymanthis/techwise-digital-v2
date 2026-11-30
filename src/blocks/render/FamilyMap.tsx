import { FamilyMap } from '@/components/patterns/FamilyMap'
import { SectionHead } from '@/components/patterns/SectionHead'
import { fill, label } from '@/lib/view/copy'
import { OPTIONS, optionLabel } from '@/lib/view/options'
import { siteCopy, sitePlatforms } from '@/lib/view/site'
import type { FamilyMapBlock as FamilyMapData, Platform } from '@/payload-types'

import { sectionHeading } from './shared'

const parentId = (p: Platform) => (typeof p.parent === 'object' && p.parent ? p.parent.id : (p.parent ?? null))

/** FM — a parent product and its products (Platforms hub): the map, with the "also covers" names and a link to the parent. */
export async function FamilyMapBlock({ block }: { block: FamilyMapData }) {
  const parentRef = typeof block.platform === 'object' && block.platform ? block.platform : null
  const [platforms, copy] = await Promise.all([sitePlatforms(), siteCopy()])
  const parent = platforms.find((p) => p.id === (parentRef?.id ?? block.platform))
  if (!parent) return null
  const members = platforms.filter((p) => parentId(p) === parent.id)
  if (!members.length) return null
  const pp = copy.platformPage ?? {}
  const head = sectionHeading(block)
  const headingId = block.id ? `family-map-${block.id}` : undefined
  return (
    <section className="surface-white" aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && <SectionHead {...head} intro={block.intro} id={headingId} className="mb-12 lg:mb-16" />}
        <FamilyMap
          parent={{ key: parent.id, href: `/platforms/${parent.slug}`, icon: parent.icon, title: parent.title, line: parent.outcome, family: optionLabel(OPTIONS.platformFamily, parent.family) }}
          members={members.map((m) => ({ key: m.id, href: `/platforms/${m.slug}`, icon: m.icon, title: m.title, line: m.outcome }))}
          alsoCovers={parent.alsoCovers ?? []}
          labels={{ alsoCovers: label(pp.alsoCovers), link: fill(copy.labels?.exploreService, { title: parent.title }) }}
          link
        />
      </div>
    </section>
  )
}
