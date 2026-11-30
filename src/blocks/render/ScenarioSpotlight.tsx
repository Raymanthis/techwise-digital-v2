import { Scenarios } from '@/components/patterns/Scenarios'
import { SectionHead } from '@/components/patterns/SectionHead'
import { fill, label } from '@/lib/view/copy'
import { siteCopy, siteIndustries } from '@/lib/view/site'
import type { Industry, ScenarioSpotlightBlock as ScenarioSpotlightData } from '@/payload-types'

import { sectionHeading } from './shared'

/**
 * XS · ledger with links — the Industries hub's spotlight: the first example scenario of each chosen sector (up to
 * three), each labelled "Example scenario" and ending in a link to its sector. Without the label, nothing shows.
 */
export async function ScenarioSpotlightBlock({ block }: { block: ScenarioSpotlightData }) {
  const [industries, copy] = await Promise.all([siteIndustries(), siteCopy()])
  const tag = label(copy.industryPage?.scenarioLabel)
  if (!tag) return null
  const chosen = (block.industries ?? [])
    .map((ref) => industries.find((i) => i.id === (typeof ref === 'object' && ref ? ref.id : ref)))
    .filter((i): i is Industry => Boolean(i))
  const items = chosen.flatMap((i) => {
    const s = (i.scenarios ?? []).find((x) => x.title?.trim())
    if (!s) return []
    const link = fill(copy.hubs?.exploreSector, { title: i.title })
    return [{ key: `${i.id}`, title: s.title, body: s.body, link: link ? { label: link, href: `/industries/${i.slug}` } : null }]
  })
  if (!items.length) return null
  const head = sectionHeading(block)
  const headingId = block.id ? `scenarios-${block.id}` : undefined
  return (
    <section className="surface-ink" aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && <SectionHead {...head} intro={block.intro ?? copy.industryPage?.scenariosNote} id={headingId} className="mb-12 lg:mb-16" />}
        <Scenarios items={items} label={tag} />
      </div>
    </section>
  )
}
