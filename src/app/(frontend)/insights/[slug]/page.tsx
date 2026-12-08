import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment, type ReactNode } from 'react'

import { allocateSurfaces, Band } from '@/components/page/Band'
import { absoluteUrl, Breadcrumb, jsonLd } from '@/components/page/Breadcrumb'
import { PageHeader } from '@/components/page/PageHeader'
import { ArticleCard } from '@/components/patterns/Cards'
import { EnquiryBand } from '@/components/patterns/EnquiryBand'
import { RelatedList, type RelatedItem } from '@/components/patterns/RelatedList'
import { SectionHead } from '@/components/patterns/SectionHead'
import { getSeoDefaults, listArticles } from '@/lib/cms'
import { getCms } from '@/lib/cms/client'
import { mediaSrc } from '@/lib/cms/media'
import { publishedOnly, readOptions } from '@/lib/cms/mode'
import { isStaging } from '@/lib/site-mode'
import { fill, label } from '@/lib/view/copy'
import { enquiryCopy, interestOptions } from '@/lib/view/enquiry'
import { dayMonthYear, isoDate } from '@/lib/view/format'
import { toImage } from '@/lib/view/image'
import { siteCopy, siteFacts, siteHeader, sitePlatforms, siteServices } from '@/lib/view/site'
import type { Article, Course, Service, TeamMember, Topic } from '@/payload-types'

type Params = { slug: string }

/** Long-form type for the article body: the same measure and rules as the legal pages' prose. */
const prose = [
  'max-w-[45rem] text-[17px] leading-[1.7]',
  '[&>*+*]:mt-5',
  '[&_h2]:text-h3 [&_h2]:font-display [&>h2]:mt-14 [&>h2:first-child]:mt-0 [&>h2]:pt-6 [&>h2]:border-t [&>h2]:border-(--tone-line)',
  '[&_h3]:text-h4 [&_h3]:font-display [&>h3]:mt-10',
  '[&_ul]:pl-5 [&_ul]:list-[square] [&_ol]:pl-5 [&_ol]:list-decimal [&_li+li]:mt-2 [&_li]:pl-1',
  '[&_a]:underline [&_a]:underline-offset-[3px] [&_a]:decoration-1 hover:[&_a]:decoration-2',
  '[&_strong]:font-semibold',
].join(' ')

const obj = <T extends object>(v: number | T | null | undefined): T | null => (typeof v === 'object' && v !== null ? v : null)
const liveOk = <T extends { _status?: 'draft' | 'published' | null }>(d: T | null): T | null => (d && (isStaging() || (d._status ?? 'published') === 'published') ? d : null)

async function getArticle(slug: string): Promise<Article | null> {
  const payload = await getCms()
  const { docs } = await payload.find({ collection: 'articles', where: publishedOnly({ slug: { equals: slug } }), limit: 1, depth: 1, ...readOptions() })
  return docs[0] ?? null
}

export async function generateStaticParams(): Promise<Params[]> {
  return (await listArticles()).map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const [article, seo] = await Promise.all([getArticle(slug), getSeoDefaults()])
  if (!article) return {}
  const description = article.seo?.description || article.excerpt || seo.defaultDescription || undefined
  const image = mediaSrc(article.seo?.image, 'hero') ?? mediaSrc(article.image, 'hero') ?? mediaSrc(seo.shareCard?.image, 'hero')
  return {
    title: article.seo?.title ? { absolute: article.seo.title } : article.title,
    ...(description ? { description } : {}),
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: { type: 'article', ...(article.publishedAt ? { publishedTime: article.publishedAt } : {}), ...(image ? { images: [{ url: image }] } : {}) },
  }
}

type Section = { key: string; ink?: boolean; render: (surface: 'paper' | 'white' | 'ink') => ReactNode }

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) notFound()

  const [copy, facts, header, others, services, platforms] = await Promise.all([siteCopy(), siteFacts(), siteHeader(), listArticles({ limit: 4 }), siteServices(), sitePlatforms()])
  const path = `/insights/${article.slug}`
  const topic = obj<Topic>(article.topic)
  const member = obj<TeamMember>(article.authorMember)
  const author = member?.name || label(article.authorName)
  const readTime = article.readingTime ? fill(copy.labels?.readTime, { n: article.readingTime }) : undefined
  const service = liveOk(obj<Service>(article.relatedService))
  const course = liveOk(obj<Course>(article.relatedCourse))
  const more = others.filter((a) => a.id !== article.id).slice(0, 3)
  const navLabel = (href: string) => header.nav?.find((n) => n.href === href)?.label
  const insightsLabel = navLabel('/insights')

  const related: RelatedItem[] = []
  if (service) related.push({ key: `s-${service.id}`, kind: navLabel('/services') ?? '', title: service.title, href: `/services/${service.slug}`, meta: service.navSummary ?? null })
  if (course) related.push({ key: `c-${course.id}`, kind: label(copy.platformPage?.courseTag) ?? '', title: course.title, href: `/training/${course.slug}` })

  const sections: Section[] = []
  sections.push({
    key: 'body',
    render: (surface) => (
      <Band surface={surface} id="article">
        <p className="caps-micro muted flex flex-wrap gap-x-3 gap-y-1">
          {author && <span>{author}</span>}
          {article.publishedAt && <time dateTime={isoDate(article.publishedAt)}>{dayMonthYear(article.publishedAt)}</time>}
          {readTime && <span>{readTime}</span>}
        </p>
        {article.body && <RichText data={article.body} className={`mt-10 ${prose}`} />}
        {related.length > 0 && (
          <div className="mt-16 max-w-[45rem]">
            <RelatedList items={related} />
          </div>
        )}
      </Band>
    ),
  })

  if (more.length && insightsLabel) {
    const allLabel = fill(copy.labels?.allOf, { section: insightsLabel.toLowerCase() })
    sections.push({
      key: 'more',
      render: (surface) => (
        <Band surface={surface} id="more" headingId="more-title">
          <SectionHead form="label" heading={insightsLabel} id="more-title" action={allLabel ? { label: allLabel, href: '/insights' } : null} className="mb-12 lg:mb-16" />
          <div className={`grid gap-4 ${more.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'}`}>
            {more.map((a) => {
              const t = obj<Topic>(a.topic)
              const rt = a.readingTime ? fill(copy.labels?.readTime, { n: a.readingTime }) : undefined
              return (
                <ArticleCard
                  key={a.id}
                  title={a.title}
                  href={`/insights/${a.slug}`}
                  image={toImage(a.image, 'card')}
                  topic={t?.title}
                  meta={[a.publishedAt ? <time key="d" dateTime={isoDate(a.publishedAt)}>{dayMonthYear(a.publishedAt)}</time> : null, rt ? <span key="r">{rt}</span> : null].filter(Boolean)}
                />
              )
            })}
          </div>
        </Band>
      ),
    })
  }

  const sp = copy.servicePage ?? {}
  const form = copy.enquiryForm ? enquiryCopy(copy.enquiryForm) : null
  if (form && copy.enquiryForm) {
    const bookCall = label(sp.bookCall) && label(sp.bookCallHref) ? { label: sp.bookCall!, href: sp.bookCallHref! } : null
    sections.push({
      key: 'enquire',
      render: (surface) => (
        <EnquiryBand
          surface={surface}
          id="enquire"
          heading={service ? fill(sp.ctaHeading, { service: service.title }) : undefined}
          body={sp.ctaBody}
          bookCall={bookCall}
          phone={facts.phoneMain}
          email={facts.emailEnquiries}
          form={form}
          options={interestOptions(services, platforms, copy.enquiryForm!)}
          defaultInterest={service ? `service:${service.slug}` : course ? 'training' : undefined}
        />
      ),
    })
  }

  const surfaces = allocateSurfaces(sections)
  const url = absoluteUrl(path)
  const image = mediaSrc(article.image, 'hero')
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    ...(article.excerpt ? { description: article.excerpt } : {}),
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    dateModified: article.updatedAt,
    ...(author ? { author: { '@type': member ? 'Person' : 'Organization', name: author } } : {}),
    ...(facts.registeredName ? { publisher: { '@type': 'Organization', name: facts.registeredName } } : {}),
    ...(url ? { url, mainEntityOfPage: url } : {}),
    ...(image ? { image } : {}),
  }

  return (
    <>
      <PageHeader
        breadcrumb={<Breadcrumb section="/insights" current={article.title} path={path} />}
        eyebrow={topic?.title}
        title={article.title}
        lead={article.excerpt}
        media={toImage(article.image, 'hero')}
      />
      {sections.map((s, i) => (
        <Fragment key={s.key}>{s.render(surfaces[i])}</Fragment>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleLd) }} />
    </>
  )
}
