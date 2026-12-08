import 'server-only'

import { cache } from 'react'

import { getCms } from '@/lib/cms/client'
import { readOptions } from '@/lib/cms'
import { publishedOnly } from '@/lib/cms/mode'
import { isStaging } from '@/lib/site-mode'
import type { CaseStudy, Certification, Role, TeamMember } from '@/payload-types'

/** On the live site a sample record is left out (access hides it too; this keeps the rule visible in the page code). */
export const realOnLive = <T extends { isSample?: boolean | null }>(items: T[]): T[] => (isStaging() ? items : items.filter((d) => d.isSample === false))

async function list<T>(collection: 'team-members' | 'certifications' | 'roles' | 'case-studies', sort: string, depth = 1): Promise<T[]> {
  const payload = await getCms()
  const { docs } = await payload.find({ collection, where: publishedOnly(), sort, limit: 100, pagination: false, depth, ...readOptions() })
  return realOnLive(docs as { isSample?: boolean | null }[]) as T[]
}

/** The team, in the editor's order. */
export const siteTeam = cache(() => list<TeamMember>('team-members', 'order'))
/** Partner designations and staff certifications, as entered. */
export const siteCertifications = cache(() => list<Certification>('certifications', 'createdAt'))
/** Open roles, newest first; a closed role is not listed. */
export const siteRoles = cache(async () => (await list<Role>('roles', '-createdAt')).filter((r) => r.status === 'open'))
/** Case studies, newest first, sector, services, platforms and image filled in. */
export const siteCaseStudies = cache(() => list<CaseStudy>('case-studies', '-createdAt', 2))

const validSlug = (slug: string) => Boolean(slug) && /^[a-z0-9-]+$/.test(slug)

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  if (!validSlug(slug)) return null
  return (await siteCaseStudies()).find((c) => c.slug === slug) ?? null
}

/** A role by slug; null when it is closed, a draft on live, or a sample on live. */
export async function getRoleBySlug(slug: string): Promise<Role | null> {
  if (!validSlug(slug)) return null
  return (await siteRoles()).find((r) => r.slug === slug) ?? null
}
