import type { Payload, ServerProps } from 'payload'

import { FACT_RULES } from '../../access/visibility'

const COLLECTIONS: { slug: string; label: string }[] = [
  { slug: 'team-members', label: 'Team members' },
  { slug: 'case-studies', label: 'Case studies' },
  { slug: 'testimonials', label: 'Testimonials' },
  { slug: 'certifications', label: 'Certifications' },
  { slug: 'roles', label: 'Open roles' },
  { slug: 'sessions', label: 'Course sessions' },
  { slug: 'support-tiers', label: 'Support tiers' },
  { slug: 'media', label: 'Media' },
]

const RULE_LABEL: Record<string, string> = {
  mustBeReal: 'Must be real before go-live',
  hiddenUntilReal: 'Hidden on the live site until real',
  default: 'Shown wherever it is used',
}

/** The short rule tag on each fact row: ink = must be real, outline = hidden until real, plain = shown as entered. */
const RULE_TAG: Record<string, { text: string; tone?: 'ink' | 'outline' }> = {
  mustBeReal: { text: 'Must be real', tone: 'ink' },
  hiddenUntilReal: { text: 'Hidden until real', tone: 'outline' },
  default: { text: 'Shown as entered' },
}

async function countSamples(payload: Payload, slug: string): Promise<number | null> {
  // Skip any collection that is not registered.
  if (!payload.collections[slug as keyof typeof payload.collections]) return null
  const result = await payload.count({
    collection: slug as never,
    where: { isSample: { equals: true } },
    overrideAccess: true,
  })
  return result.totalDocs
}

export default async function SampleDashboard({ payload }: ServerProps) {
  const adminRoute = payload.config.routes.admin

  const rows = await Promise.all(
    COLLECTIONS.map(async (c) => ({ ...c, count: await countSamples(payload, c.slug) })),
  )

  let sampleFacts: string[] = []
  try {
    const facts = (await payload.findGlobal({
      slug: 'fact-sheet' as never,
      depth: 0,
      overrideAccess: true,
    })) as unknown as Record<string, { isSample?: boolean | null } | undefined>
    sampleFacts = Object.keys(FACT_RULES).filter((key) => facts[key] && facts[key]?.isSample !== false)
  } catch {
    sampleFacts = []
  }

  // Plain-English names: each fact group's admin label from the fact sheet config.
  const factFields = (payload.config.globals.find((g) => g.slug === 'fact-sheet')?.fields ?? []) as {
    name?: string
    label?: unknown
  }[]
  const factLabel = (key: string): string => {
    const label = factFields.find((f) => f.name === key)?.label
    return typeof label === 'string' ? label : key
  }

  const live = rows.filter((r) => r.count !== null)

  return (
    <section className="tw-samples" aria-labelledby="tw-samples-title">
      <header className="tw-samples__head">
        <p className="tw-eyebrow">Before go-live</p>
        <h2 className="tw-samples__title" id="tw-samples-title">
          Sample records still to replace
        </h2>
        <p className="tw-samples__lede">
          These were invented for staging. Open each list, then untick “Sample record” once the entry is real.
        </p>
      </header>
      <ul className="tw-samples__tiles">
        {live.map((r) => (
          <li key={r.slug}>
            <a
              className={`tw-tile${r.count ? ' is-live' : ''}`}
              href={`${adminRoute}/collections/${r.slug}?where[isSample][equals]=true`}
            >
              <span className="tw-tile__num">{r.count}</span>
              <span className="tw-tile__meta">
                <span className="tw-tile__label">{r.label}</span>
                <span className="tw-tile__hint">{r.count ? 'still sample' : 'all real'}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="tw-samples__facts">
        <div className="tw-samples__facts-head">
          <h3 className="tw-samples__sub">Company facts still sample</h3>
          <ul className="tw-samples__legend" aria-label="What each tag means">
            <li>
              <span className="tw-tag tw-tag--ink">Must be real</span> before go-live
            </li>
            <li>
              <span className="tw-tag tw-tag--outline">Hidden until real</span> on the live site
            </li>
          </ul>
        </div>
        {sampleFacts.length === 0 ? (
          <p className="tw-samples__none">None.</p>
        ) : (
          <ul className="tw-facts">
            {sampleFacts.map((key) => {
              const rule = FACT_RULES[key]
              const tag = RULE_TAG[rule] ?? RULE_TAG.default
              return (
                <li key={key}>
                  <a href={`${adminRoute}/globals/fact-sheet`}>
                    <span className="tw-facts__name">{factLabel(key)}</span>
                    <span className={`tw-tag${tag.tone ? ` tw-tag--${tag.tone}` : ''}`} title={RULE_LABEL[rule] ?? RULE_LABEL.default}>
                      {tag.text}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
