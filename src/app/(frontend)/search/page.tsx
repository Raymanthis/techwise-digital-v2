import { Search } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { Where } from 'payload'

import { RenderBlocks } from '@/blocks/render'
import { allocateSurfaces, Band } from '@/components/page/Band'
import { Breadcrumb } from '@/components/page/Breadcrumb'
import { PageHeader } from '@/components/page/PageHeader'
import { RelatedList, type RelatedItem } from '@/components/patterns/RelatedList'
import { SectionHead } from '@/components/patterns/SectionHead'
import { getCms } from '@/lib/cms/client'
import { publishedOnly, readOptions } from '@/lib/cms/mode'
import { blockAnchor } from '@/lib/view/anchor'
import { sitePage } from '@/lib/view/site'

type Props = { searchParams: Promise<{ q?: string | string[] }> }

/** What the search looks through: each collection, its page path, the hub that names the group, and the fields matched. */
const SOURCES = [
  { collection: 'services', hub: '/services', base: '/services', fields: ['title', 'outcome', 'navSummary'], line: 'navSummary' },
  { collection: 'platforms', hub: '/platforms', base: '/platforms', fields: ['title', 'outcome', 'navSummary'], line: 'navSummary' },
  { collection: 'industries', hub: '/industries', base: '/industries', fields: ['title', 'summary'], line: 'summary' },
  { collection: 'courses', hub: '/training', base: '/training', fields: ['title', 'summary'], line: 'summary' },
  { collection: 'articles', hub: '/insights', base: '/insights', fields: ['title', 'excerpt'], line: 'excerpt' },
  { collection: 'case-studies', hub: '/case-studies', base: '/case-studies', fields: ['title', 'challenge'], line: null },
] as const

const MAX_PER_GROUP = 20

export async function generateMetadata(): Promise<Metadata> {
  const page = await sitePage('/search')
  return { ...(page ? { title: page.title } : {}), robots: { index: false, follow: true }, alternates: { canonical: '/search' } }
}

type Group = { key: string; label: string; items: RelatedItem[] }

async function find(q: string): Promise<Group[]> {
  const payload = await getCms()
  const groups = await Promise.all(
    SOURCES.map(async (s): Promise<Group | null> => {
      const where: Where = { or: s.fields.map((f) => ({ [f]: { like: q } })) }
      const [{ docs }, hub] = await Promise.all([
        payload.find({ collection: s.collection, where: publishedOnly(where), limit: MAX_PER_GROUP, depth: 0, sort: 'title', ...readOptions() }),
        sitePage(s.hub),
      ])
      if (!docs.length || !hub) return null
      const items = docs.map((d) => {
        const doc = d as unknown as Record<string, unknown> & { id: number; slug: string; title: string }
        const line = s.line ? doc[s.line] : null
        return { key: `${s.collection}-${doc.id}`, kind: hub.title, title: doc.title, href: `${s.base}/${doc.slug}`, meta: typeof line === 'string' && line.trim() ? line : null }
      })
      return { key: s.collection, label: hub.title, items }
    }),
  )
  return groups.filter((g): g is Group => g !== null)
}

/**
 * Site search (PRD §6.14): `?q=` matched against the title and summary of services, platforms, industries, courses,
 * articles and case studies, results grouped by type and named after their hub. The words come from the Search
 * Pages doc: its opener names the page and the box; with no query its other blocks (a way in through the services,
 * a contact band) follow; with no results the block named "No results" leads them. The read follows the site mode,
 * so the live site never finds drafts or sample records.
 */
export default async function SearchPage({ searchParams }: Props) {
  const page = await sitePage('/search')
  if (!page) notFound()
  const raw = (await searchParams).q
  const q = (Array.isArray(raw) ? raw[0] : raw)?.trim().slice(0, 100) ?? ''
  const groups = q.length >= 2 ? await find(q) : []

  const hero = page.layout?.find((b) => b.blockType === 'hero')
  const title = (hero && 'heading' in hero && hero.heading) || page.title
  const lead = hero && 'lead' in hero ? hero.lead : null
  const rest = (page.layout ?? []).filter((b) => b.blockType !== 'hero' && (blockAnchor(b) !== 'no-results' || (q && groups.length === 0)))
  const surfaces = allocateSurfaces(groups.length ? [{}] : [])

  const box = (
    <form role="search" action="/search" method="get" className="flex w-full max-w-[34rem] gap-2">
      <label htmlFor="search-q" className="sr-only">
        {page.title}
      </label>
      <input id="search-q" type="search" name="q" defaultValue={q} className="input flex-1 text-[16px]" autoComplete="off" />
      <button type="submit" className="btn btn--primary">
        <span>{page.title}</span>
        <span className="prompt" aria-hidden>
          <Search size={14} />
        </span>
      </button>
    </form>
  )

  return (
    <>
      <PageHeader breadcrumb={<Breadcrumb current={page.title} path="/search" />} title={title} lead={lead} aside={box} />
      {groups.length > 0 ? (
        <Band surface={surfaces[0]} id="results">
          <div className="grid gap-16">
            {groups.map((g) => (
              <div key={g.key}>
                <SectionHead form="label" heading={g.label} id={`results-${g.key}`} className="mb-8" />
                <RelatedList items={g.items} />
              </div>
            ))}
          </div>
        </Band>
      ) : (
        <RenderBlocks blocks={rest} page={{ title: page.title, path: '/search' }} rhythm="auto" />
      )}
    </>
  )
}
