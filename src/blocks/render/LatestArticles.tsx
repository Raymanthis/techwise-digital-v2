import { ArticleCard } from '@/components/patterns/Cards'
import { SectionHead } from '@/components/patterns/SectionHead'
import { listArticles } from '@/lib/cms'
import { dayMonthYear, isoDate } from '@/lib/view/format'
import { toImage } from '@/lib/view/image'
import { siteHeader } from '@/lib/view/site'
import type { LatestArticlesBlock as LatestArticlesData } from '@/payload-types'

/**
 * Latest insights (paper): three article cards, newest first, with an "All …" link named after the Insights item
 * in the main menu. No published articles → no section.
 */
export async function LatestArticlesBlock({ block }: { block: LatestArticlesData }) {
  const [articles, header] = await Promise.all([listArticles({ limit: block.limit ?? 3 }), siteHeader()])
  if (!articles.length) return null
  const navItem = header.nav?.find((n) => n.href === '/insights')
  const headingId = block.id ? `articles-${block.id}` : undefined
  return (
    <section className="surface-paper" aria-labelledby={block.heading ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {block.heading && (
          <SectionHead
            heading={block.heading}
            id={headingId}
            action={navItem ? { label: `All ${navItem.label.toLowerCase()}`, href: navItem.href } : null}
            className="mb-12 lg:mb-16"
          />
        )}
        <div className={`grid gap-4 ${articles.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'}`}>
          {articles.map((a) => {
            const topic = typeof a.topic === 'object' && a.topic ? a.topic.title : undefined
            const meta = [
              a.publishedAt ? (
                <time key="d" dateTime={isoDate(a.publishedAt)}>
                  {dayMonthYear(a.publishedAt)}
                </time>
              ) : null,
              a.readingTime ? <span key="r">{`${a.readingTime} min read`}</span> : null,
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
      </div>
    </section>
  )
}
