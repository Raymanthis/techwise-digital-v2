import { refMany, type SeedDoc } from '../core'
import type { Inputs } from '../inputs'
import { caseStudyKey, industryKey, industrySlug, serviceKey, serviceSlug, supportTierKey } from './links'
import { SERVICE_DEFS } from './taxonomy'

type Taxonomy = { services: SeedDoc[]; platforms: SeedDoc[]; industries: SeedDoc[] }

/**
 * Relationships that point from a service or industry to records seeded later (support tiers, case studies).
 * The sample records only say which services and sector a case study is about, so the other direction is
 * derived here. These are written by the link pass once the targets exist.
 */
export function withInverseLinks(taxonomy: Taxonomy, inputs: Inputs): Taxonomy {
  const tierKeys = inputs.supportTiers.map((tier) => supportTierKey(tier.name))
  const managed = new Set(SERVICE_DEFS.filter((s) => s.group === 'managed-services').map((s) => serviceKey(s.slug)))

  const casesByService = new Map<string, string[]>()
  const casesByIndustry = new Map<string, string[]>()
  for (const cs of inputs.caseStudies) {
    for (const name of cs.services) {
      const key = serviceKey(serviceSlug(name))
      casesByService.set(key, [...(casesByService.get(key) ?? []), caseStudyKey(cs.slug)])
    }
    const industry = industryKey(industrySlug(cs.sector))
    casesByIndustry.set(industry, [...(casesByIndustry.get(industry) ?? []), caseStudyKey(cs.slug)])
  }

  const services = taxonomy.services.map((doc) => {
    const cases = casesByService.get(doc.key)
    return {
      ...doc,
      refs: {
        ...doc.refs,
        ...(managed.has(doc.key) && tierKeys.length ? { supportTiers: refMany('support-tiers', tierKeys) } : {}),
        ...(cases ? { caseStudies: refMany('case-studies', cases) } : {}),
      },
    }
  })
  const industries = taxonomy.industries.map((doc) => {
    const cases = casesByIndustry.get(doc.key)
    return cases ? { ...doc, refs: { ...doc.refs, caseStudies: refMany('case-studies', cases) } } : doc
  })
  return { ...taxonomy, services, industries }
}
