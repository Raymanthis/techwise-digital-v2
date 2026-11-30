import 'server-only'

import type { Where } from 'payload'

import type { Industry, Page, Platform, Problem, Service } from '../../payload-types'
import { getCms } from './client'
import { publishedOnly, readOptions } from './mode'

type ServiceGroup = NonNullable<Service['group']>
type ServiceNeed = NonNullable<Service['needs']>[number]

/** Services in menu order, optionally for one group or one need. */
export async function listServices(opts: { group?: ServiceGroup; needs?: ServiceNeed } = {}): Promise<Service[]> {
  const payload = await getCms()
  const and: Where[] = []
  if (opts.group) and.push({ group: { equals: opts.group } })
  if (opts.needs) and.push({ needs: { equals: opts.needs } })
  const { docs } = await payload.find({
    collection: 'services',
    where: publishedOnly(and.length ? { and } : undefined),
    sort: 'order',
    limit: 100,
    pagination: false,
    depth: 1,
    ...readOptions(),
  })
  return docs
}

/** Platforms in menu order. Power Apps and Power BI carry their parent. */
export async function listPlatforms(): Promise<Platform[]> {
  const payload = await getCms()
  const { docs } = await payload.find({
    collection: 'platforms',
    where: publishedOnly(),
    sort: 'order',
    limit: 100,
    pagination: false,
    depth: 1,
    ...readOptions(),
  })
  return docs
}

export async function listIndustries(): Promise<Industry[]> {
  const payload = await getCms()
  const { docs } = await payload.find({
    collection: 'industries',
    where: publishedOnly(),
    sort: 'order',
    limit: 100,
    pagination: false,
    depth: 1,
    ...readOptions(),
  })
  return docs
}

/** A problem statement and the one service or platform that fixes it. */
export type ProblemRow = {
  id: number
  statement: string
  order: number | null
  showOnHome: boolean
  fix: { kind: 'service' | 'platform'; slug: string; title: string; href: string } | null
}

function toProblemRow(problem: Problem): ProblemRow {
  const service = typeof problem.fixService === 'object' ? problem.fixService : null
  const platform = typeof problem.fixPlatform === 'object' ? problem.fixPlatform : null
  const fix: ProblemRow['fix'] = service
    ? { kind: 'service', slug: service.slug, title: service.title, href: `/services/${service.slug}` }
    : platform
      ? { kind: 'platform', slug: platform.slug, title: platform.title, href: `/platforms/${platform.slug}` }
      : null
  return { id: problem.id, statement: problem.statement, order: problem.order ?? null, showOnHome: Boolean(problem.showOnHome), fix }
}

/** Problem statements in order, with the fix's slug and title filled in. `home: true` keeps only those flagged for the home page. */
export async function listProblems(opts: { home?: boolean; limit?: number } = {}): Promise<ProblemRow[]> {
  const payload = await getCms()
  const { docs } = await payload.find({
    collection: 'problems',
    where: opts.home ? { showOnHome: { equals: true } } : undefined,
    sort: 'order',
    limit: opts.limit ?? 100,
    pagination: false,
    depth: 1,
    ...readOptions(),
  })
  return docs.map(toProblemRow)
}

/** The page at a path such as `/` or `/training/teams`, with its blocks' images and services filled in. Null when there is none. */
export async function getPageByPath(path: string): Promise<Page | null> {
  const payload = await getCms()
  const normalised = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`
  const { docs } = await payload.find({
    collection: 'pages',
    where: publishedOnly({ path: { equals: normalised } }),
    limit: 1,
    depth: 2,
    ...readOptions(),
  })
  return docs[0] ?? null
}

/**
 * One service by its slug, with everything its page draws filled in: platforms, industries, FAQs, support tiers,
 * case studies (with their sector) and courses. Null when there is none, or when the live site may not show it
 * (a draft). On the live site related records the public may not read (drafts, sample case studies) are left out
 * by access; the page also checks.
 */
export async function getServiceBySlug(slug: string): Promise<Service | null> {
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) return null
  const payload = await getCms()
  const { docs } = await payload.find({
    collection: 'services',
    where: publishedOnly({ slug: { equals: slug } }),
    limit: 1,
    depth: 2,
    ...readOptions(),
  })
  return docs[0] ?? null
}

/**
 * One platform by its slug, with what its page draws filled in: parent, services (its "what we do" rows), courses,
 * articles and FAQs. Null when there is none, or when the live site may not show it.
 */
export async function getPlatformBySlug(slug: string): Promise<Platform | null> {
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) return null
  const payload = await getCms()
  const { docs } = await payload.find({
    collection: 'platforms',
    where: publishedOnly({ slug: { equals: slug } }),
    limit: 1,
    depth: 2,
    ...readOptions(),
  })
  return docs[0] ?? null
}

/**
 * One industry by its slug, with services, platforms, FAQs and case studies filled in. Null when there is none, or
 * when the live site may not show it. Compliance notes still flagged for the client's review are the page's to
 * leave out on the live site.
 */
export async function getIndustryBySlug(slug: string): Promise<Industry | null> {
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) return null
  const payload = await getCms()
  const { docs } = await payload.find({
    collection: 'industries',
    where: publishedOnly({ slug: { equals: slug } }),
    limit: 1,
    depth: 2,
    ...readOptions(),
  })
  return docs[0] ?? null
}

/** Industries that list a platform (its "Where we see it used"), in menu order. */
export async function listIndustriesUsing(platformId: number): Promise<Industry[]> {
  const payload = await getCms()
  const { docs } = await payload.find({
    collection: 'industries',
    where: publishedOnly({ platforms: { contains: platformId } }),
    sort: 'order',
    limit: 100,
    pagination: false,
    depth: 0,
    ...readOptions(),
  })
  return docs
}
