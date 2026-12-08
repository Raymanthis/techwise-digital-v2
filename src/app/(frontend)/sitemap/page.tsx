import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Band } from '@/components/page/Band'
import { Breadcrumb } from '@/components/page/Breadcrumb'
import { PageHeader } from '@/components/page/PageHeader'
import { IndexColumns, type IndexGroup, type IndexItem } from '@/components/patterns/IndexColumns'
import { getCms } from '@/lib/cms/client'
import { publishedOnly, readOptions } from '@/lib/cms/mode'
import { siteFooter, sitePage } from '@/lib/view/site'
import type { Page } from '@/payload-types'

/** Record collections and the hub page their pages sit under. */
const RECORDS = [
  { collection: 'services', hub: '/services', icon: 'layers' },
  { collection: 'platforms', hub: '/platforms', icon: 'boxes' },
  { collection: 'industries', hub: '/industries', icon: 'building-2' },
  { collection: 'courses', hub: '/training', icon: 'graduation-cap' },
  { collection: 'case-studies', hub: '/case-studies', icon: 'file-check' },
  { collection: 'articles', hub: '/insights', icon: 'newspaper' },
  { collection: 'roles', hub: '/careers', icon: 'briefcase' },
] as const

/** Steps of a flow, not pages to land on. */
const SKIP = new Set(['/training/booking', '/training/booking/confirmed', '/sitemap'])

export async function generateMetadata(): Promise<Metadata> {
  const page = await sitePage('/sitemap')
  return { ...(page ? { title: page.title } : {}), alternates: { canonical: '/sitemap' } }
}

/**
 * HTML sitemap (PRD §6.14): every Pages doc and every public record. Each hub heads a group of its records (named
 * after the hub page); the other pages (company, contact, legal) form one group named after the footer column that
 * holds them. Follows the site mode, so the live site lists no drafts or sample records.
 */
export default async function SitemapPage() {
  const page = await sitePage('/sitemap')
  if (!page) notFound()
  const payload = await getCms()
  const [{ docs: pages }, footer, ...records] = await Promise.all([
    payload.find({ collection: 'pages', where: publishedOnly(), sort: 'path', limit: 200, pagination: false, depth: 0, ...readOptions() }),
    siteFooter(),
    ...RECORDS.map((r) => payload.find({ collection: r.collection, where: publishedOnly(), sort: 'title', limit: 200, pagination: false, depth: 0, ...readOptions() })),
  ])

  const byPath = new Map(pages.filter((p): p is Page & { path: string } => Boolean(p.path)).map((p) => [p.path, p]))
  const used = new Set<string>()
  const groups: IndexGroup[] = []

  RECORDS.forEach((r, i) => {
    const hub = byPath.get(r.hub)
    if (!hub) return
    used.add(r.hub)
    const children: IndexItem[] = pages
      .filter((p) => p.path && p.path.startsWith(`${r.hub}/`) && !SKIP.has(p.path))
      .map((p) => (used.add(p.path!), { key: `p-${p.id}`, href: p.path!, icon: r.icon, title: p.title }))
    const items: IndexItem[] = [
      { key: `hub-${hub.id}`, href: r.hub, icon: r.icon, title: hub.title },
      ...children,
      ...records[i].docs.map((d) => {
        const doc = d as unknown as { id: number; slug: string; title: string; icon?: string | null }
        return { key: `${r.collection}-${doc.id}`, href: `${r.hub}/${doc.slug}`, icon: doc.icon || r.icon, title: doc.title }
      }),
    ]
    groups.push({ key: r.collection, label: hub.title, headingId: `sitemap-${r.collection}`, items })
  })

  const others = pages.filter((p) => p.path && !used.has(p.path) && !SKIP.has(p.path))
  const companyColumn = (footer.columns ?? []).find((c) => c.source === 'company')
  if (others.length && companyColumn?.title) {
    groups.unshift({ key: 'pages', label: companyColumn.title, headingId: 'sitemap-pages', items: others.map((p) => ({ key: `p-${p.id}`, href: p.path!, icon: 'file-text', title: p.title })) })
  }

  const hero = page.layout?.find((b) => b.blockType === 'hero')
  return (
    <>
      <PageHeader
        breadcrumb={<Breadcrumb current={page.title} path="/sitemap" />}
        title={(hero && 'heading' in hero && hero.heading) || page.title}
        lead={hero && 'lead' in hero ? hero.lead : null}
      />
      {groups.length > 0 && (
        <Band surface="paper" id="pages">
          <IndexColumns variant="lists" groups={groups} />
        </Band>
      )}
    </>
  )
}
