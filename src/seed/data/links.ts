import { slugify } from '../../fields/slug'
import { INDUSTRY_DEFS, PLATFORM_DEFS, SERVICE_DEFS } from './taxonomy'

/* Turns the names used in the sample records ("AI & Automation", "Power Apps") into seed keys of the taxonomy docs. */

/** Products the sample records name that are not platform pages of their own. */
const PLATFORM_ALIASES: Record<string, string> = {
  'power-automate': 'power-platform',
  dataverse: 'power-platform',
}

function pick(kind: string, slugs: string[], name: string, aliases: Record<string, string> = {}): string {
  const slug = aliases[slugify(name)] ?? slugify(name)
  if (!slugs.includes(slug)) throw new Error(`The sample records name a ${kind} "${name}" that has no matching ${kind} page`)
  return slug
}

export const serviceSlug = (name: string) => pick('service', SERVICE_DEFS.map((s) => s.slug), name)
export const platformSlug = (name: string) => pick('platform', PLATFORM_DEFS.map((p) => p.slug), name, PLATFORM_ALIASES)
export const industrySlug = (name: string) => pick('industry', INDUSTRY_DEFS.map((i) => i.slug), name)

export const serviceKey = (slug: string) => `service:${slug}`
export const platformKey = (slug: string) => `platform:${slug}`
export const industryKey = (slug: string) => `industry:${slug}`
export const caseStudyKey = (slug: string) => `case-study:${slug}`
export const supportTierKey = (name: string) => `support-tier:${slugify(name)}`
export const teamKey = (name: string) => `team:${slugify(name)}`
export const courseKey = (slug: string) => `course:${slug}`

export const unique = <T>(items: T[]): T[] => [...new Set(items)]
