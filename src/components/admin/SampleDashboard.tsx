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

  return (
    <div className="sample-dashboard" style={{ marginBottom: 'var(--base)' }}>
      <h2>Sample records still to replace</h2>
      <p>These were invented for staging. Open each list, then untick “Sample record” once the entry is real.</p>
      <ul>
        {rows
          .filter((r) => r.count !== null)
          .map((r) => (
            <li key={r.slug}>
              <a href={`${adminRoute}/collections/${r.slug}?where[isSample][equals]=true`}>{r.label}</a>
              {': '}
              {r.count} still sample
            </li>
          ))}
      </ul>
      <h3>Company facts still sample</h3>
      {sampleFacts.length === 0 ? (
        <p>None.</p>
      ) : (
        <ul>
          {sampleFacts.map((key) => (
            <li key={key}>
              <a href={`${adminRoute}/globals/fact-sheet`}>{factLabel(key)}</a>
              {' — '}
              {RULE_LABEL[FACT_RULES[key]] ?? RULE_LABEL.default}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
