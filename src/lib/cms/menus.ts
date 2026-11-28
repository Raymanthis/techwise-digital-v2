import 'server-only'

import { formatSessionDate } from '../../collections/training/Sessions'
import type { Industry, Media, Platform, Service } from '../../payload-types'
import { getCms } from './client'
import { getPageByPath, listIndustries, listPlatforms, listServices } from './catalogue'
import { getNextSessions, listArticles, listCaseStudies } from './content'
import { getHeader } from './globals'
import { isMedia } from './media'
import { readOptions } from './mode'

export type MegaKind = 'services' | 'platforms' | 'industries' | 'training'

export type MegaLink = { label: string; href: string; summary?: string; icon?: string }
export type MegaColumn = { title: string; links: MegaLink[] }
export type MegaFeatured = { eyebrow?: string; title: string; href: string; image: Media | null }

export type MegaMenu = {
  kind: MegaKind
  label: string
  href: string
  introTitle: string
  introLine: string
  hubLabel: string
  hubHref: string
  columns: MegaColumn[]
  featured: MegaFeatured | null
  actionLabel: string | null
  actionHref: string | null
}

const SERVICE_GROUPS: { value: NonNullable<Service['group']>; title: string }[] = [
  { value: 'consulting-delivery', title: 'Consulting & Delivery' },
  { value: 'managed-services', title: 'Managed Services' },
]

const PLATFORM_FAMILIES: { value: NonNullable<Platform['family']>; title: string }[] = [
  { value: 'modern-work', title: 'Modern Work' },
  { value: 'business-applications', title: 'Business Applications' },
  { value: 'cloud-development', title: 'Cloud & Development' },
]

const INDUSTRY_GROUPS: { value: NonNullable<Industry['group']>; title: string }[] = [
  { value: 'financial-professional', title: 'Financial & Professional Services' },
  { value: 'commerce-industry', title: 'Commerce & Industry' },
  { value: 'public-social', title: 'Public & Social Sectors' },
]

const TRAINING_TOPICS: { label: string; value: string }[] = [
  { label: 'AI', value: 'ai' },
  { label: 'Power Platform', value: 'power-platform' },
  { label: 'Azure', value: 'azure' },
  { label: 'Microsoft 365', value: 'microsoft-365' },
]

const link = (label: string, href: string, summary?: string | null, icon?: string | null): MegaLink => ({
  label,
  href,
  ...(summary ? { summary } : {}),
  ...(icon ? { icon } : {}),
})

function groupColumns<T extends { group?: string | null; family?: string | null }>(
  items: T[],
  groups: { value: string; title: string }[],
  key: 'group' | 'family',
  toLink: (item: T) => MegaLink,
): MegaColumn[] {
  return groups
    .map((g) => ({ title: g.title, links: items.filter((item) => item[key] === g.value).map(toLink) }))
    .filter((column) => column.links.length > 0)
}

async function mediaDoc(value: number | Media | null | undefined): Promise<Media | null> {
  if (isMedia(value)) return value
  if (typeof value !== 'number') return null
  try {
    const payload = await getCms()
    return await payload.findByID({ collection: 'media', id: value, depth: 0, ...readOptions() })
  } catch {
    return null
  }
}

/**
 * The drop-down menus: for each Header nav item with a large drop-down, its link columns built from the
 * collections, its featured card (set by hand in the Header, or chosen automatically) and its action link.
 */
export async function getMegaMenus(): Promise<MegaMenu[]> {
  const header = await getHeader()
  const menus: MegaMenu[] = []

  for (const item of header.nav ?? []) {
    const kind = item.megaKind
    if (!kind || kind === 'none') continue
    const mega = item.mega ?? {}

    let columns: MegaColumn[] = []
    let auto: MegaFeatured | null = null

    if (kind === 'services') {
      const services = await listServices()
      columns = groupColumns(services, SERVICE_GROUPS, 'group', (s) => link(s.title, `/services/${s.slug}`, s.navSummary, s.icon))
      const page = await getPageByPath('/how-we-work')
      auto = page
        ? { eyebrow: 'How we work', title: page.title, href: '/how-we-work', image: await mediaDoc(page.seo?.image) }
        : null
    } else if (kind === 'platforms') {
      const platforms = await listPlatforms()
      columns = groupColumns(platforms, PLATFORM_FAMILIES, 'family', (p) => link(p.title, `/platforms/${p.slug}`, p.navSummary, p.icon))
      const [latest] = await listArticles({ limit: 1 })
      auto = latest
        ? { eyebrow: 'Latest article', title: latest.title, href: `/insights/${latest.slug}`, image: await mediaDoc(latest.image) }
        : null
    } else if (kind === 'industries') {
      const industries = await listIndustries()
      columns = groupColumns(industries, INDUSTRY_GROUPS, 'group', (i) => link(i.title, `/industries/${i.slug}`, i.summary, i.icon))
      const [study] = await listCaseStudies({ limit: 1 })
      auto = study
        ? { eyebrow: 'Case study', title: study.title, href: `/case-studies/${study.slug}`, image: await mediaDoc(study.image) }
        : { eyebrow: 'Sectors', title: mega.hubLabel || 'All industries', href: mega.hubHref || '/industries', image: null }
    } else {
      const sessions = await getNextSessions(3)
      columns = [
        {
          title: 'Next sessions',
          links: sessions.map((s) => link(s.course.title, `/training/${s.course.slug}`, formatSessionDate(s.startsAt))),
        },
        {
          title: 'Browse',
          links: [
            link('All courses', '/training'),
            ...TRAINING_TOPICS.map((t) => link(t.label, `/training?topic=${t.value}`)),
            link('Team training', '/training/teams'),
          ],
        },
      ].filter((column) => column.links.length > 0)
      const next = sessions[0]
      auto = next
        ? {
            eyebrow: 'Next session',
            title: `${next.course.title}, ${formatSessionDate(next.startsAt)}`,
            href: `/training/${next.course.slug}`,
            image: await mediaDoc(next.course.image),
          }
        : null
    }

    const manual: MegaFeatured | null =
      mega.featuredMode === 'manual' && mega.featuredTitle && mega.featuredHref
        ? {
            ...(mega.featuredEyebrow ? { eyebrow: mega.featuredEyebrow } : {}),
            title: mega.featuredTitle,
            href: mega.featuredHref,
            image: await mediaDoc(mega.featuredImage),
          }
        : null

    menus.push({
      kind,
      label: item.label,
      href: item.href,
      introTitle: mega.introTitle || item.label,
      introLine: mega.introLine || '',
      hubLabel: mega.hubLabel || `All ${item.label.toLowerCase()}`,
      hubHref: mega.hubHref || item.href,
      columns,
      featured: manual ?? auto,
      actionLabel: mega.actionLabel || null,
      actionHref: mega.actionHref || null,
    })
  }
  return menus
}
