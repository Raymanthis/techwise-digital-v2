import { ArticleCard } from '@/components/patterns/Cards'
import { RelatedList } from '@/components/patterns/RelatedList'
import { SectionHead } from '@/components/patterns/SectionHead'
import { listArticles } from '@/lib/cms'
import { dayMonthYear, isoDate } from '@/lib/view/format'
import { toImage } from '@/lib/view/image'
import { fill } from '@/lib/view/copy'
import { siteCopy, siteHeader } from '@/lib/view/site'
import type { LatestArticlesBlock as LatestArticlesData } from '@/payload-types'

import { sectionHeading } from './shared'

/**
 * RC — latest insights (paper): three article cards, newest first, with an "All …" link named after the Insights
 * item in the main menu; `layout: list` sets them as ruled rows (topic tag, title, date · read time) for a page
 * that already has its one card grid. No published articles → no section.
 */
export async function LatestArticlesBlock({ block }: { block: LatestArticlesData }) {
  const [articles, header, copy] = await Promise.all([listArticles({ limit: block.limit ?? 3 }), siteHeader(), siteCopy()])
  if (!articles.length) return null
  const navItem = header.nav?.find((n) => n.href === '/insights')
  const head = sectionHeading(block)
  const allLabel = navItem ? fill(copy.labels?.allOf, { section: navItem.label.toLowerCase() }) : undefined
  const headingId = block.id ? `articles-${block.id}` : undefined
  return (
    <section className="surface-paper" aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && (
          <SectionHead
            {...head}
            id={headingId}
            action={navItem && allLabel ? { label: allLabel, href: navItem.href } : null}
            className="mb-12 lg:mb-16"
          />
        )}
        {block.layout === 'list' ? (
          <RelatedList
            items={articles.map((a) => ({
              key: String(a.id),
              kind: typeof a.topic === 'object' && a.topic ? a.topic.title : '',
              title: a.title,
              href: `/insights/${a.slug}`,
              meta: [a.publishedAt ? dayMonthYear(a.publishedAt) : null, a.readingTime ? fill(copy.labels?.readTime, { n: a.readingTime }) : null].filter(Boolean).join(' · ') || null,
            }))}
          />
        ) : (
        <div className={`grid gap-4 ${articles.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'}`}>
          {articles.map((a) => {
            const topic = typeof a.topic === 'object' && a.topic ? a.topic.title : undefined
            const meta = [
              a.publishedAt ? (
                <time key="d" dateTime={isoDate(a.publishedAt)}>
                  {dayMonthYear(a.publishedAt)}
                </time>
              ) : null,
              a.readingTime && fill(copy.labels?.readTime, { n: a.readingTime }) ? <span key="r">{fill(copy.labels?.readTime, { n: a.readingTime })}</span> : null,
            ].filter(Boolean)
            return (
              <ArticleCard
                key={a.id}
                title={a.title}
                href={`/insights/${a.slug}`}
                image={toImage(a.image, 'card')}
                topic={topic}
                meta={meta.length ? meta.flatMap((m, i) => (i ? [' · ', m] : [m])) : undefined}
              />
            )
          })}
        </div>
        )}
      </div>
    </section>
  )
}
