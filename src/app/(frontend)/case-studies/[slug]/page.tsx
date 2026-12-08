import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment, type ReactNode } from 'react'

import { allocateSurfaces, Band, type Surface } from '@/components/page/Band'
import { absoluteUrl, Breadcrumb, jsonLd } from '@/components/page/Breadcrumb'
import { PageHeader } from '@/components/page/PageHeader'
import { TestimonialCard } from '@/components/patterns/Cards'
import { DeliveryTrack } from '@/components/patterns/DeliveryTrack'
import { EnquiryBand } from '@/components/patterns/EnquiryBand'
import { RuledGrid } from '@/components/patterns/RuledGrid'
import { SectionHead } from '@/components/patterns/SectionHead'
import { LucideIcon } from '@/components/ui/LucideIcon'
import { getSeoDefaults } from '@/lib/cms'
import { mediaSrc } from '@/lib/cms/media'
import { isStaging } from '@/lib/site-mode'
import { getCaseStudyBySlug, siteCaseStudies } from '@/lib/view/company'
import { caseStudyPageCopy } from '@/lib/view/company-copy'
import { label } from '@/lib/view/copy'
import { enquiryCopy, interestOptions } from '@/lib/view/enquiry'
import { toImage } from '@/lib/view/image'
import { siteCopy, siteFacts, sitePlatforms, siteServices } from '@/lib/view/site'
import type { Industry, Platform, Service } from '@/payload-types'

type Params = { slug: string }

const docs = <T extends { id: number }>(values: (number | T | null | undefined)[] | null | undefined): T[] =>
  (values ?? []).filter((v): v is T => typeof v === 'object' && v !== null)

const publicOnLive = <T extends { _status?: 'draft' | 'published' | null }>(items: T[]): T[] =>
  isStaging() ? items : items.filter((d) => (d._status ?? 'published') === 'published')

export async function generateStaticParams(): Promise<Params[]> {
  return (await siteCaseStudies()).map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const [study, seo] = await Promise.all([getCaseStudyBySlug(slug), getSeoDefaults()])
  if (!study) return {}
  const description = study.seo?.description || study.challenge || seo.defaultDescription || undefined
  const image = mediaSrc(study.seo?.image, 'hero') ?? mediaSrc(study.image, 'hero') ?? mediaSrc(seo.shareCard?.image, 'hero')
  return {
    title: study.seo?.title ? { absolute: study.seo.title } : study.title,
    ...(description ? { description } : {}),
    alternates: { canonical: `/case-studies/${study.slug}` },
    ...(image ? { openGraph: { images: [{ url: image }] } } : {}),
  }
}

type Section = { key: string; ink?: boolean; render: (surface: Surface) => ReactNode }

/**
 * A case study: the ink opener (sector, title, client), the story as a track — challenge → approach → outcome —
 * then the results (client-confirmed figures only on live), the quote, the services and platforms used, and the
 * enquiry band. Sample studies are staging-only; unknown or hidden slugs are a 404.
 */
export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const study = await getCaseStudyBySlug(slug)
  if (!study) notFound()

  const [copy, facts, allServices, allPlatforms] = await Promise.all([siteCopy(), siteFacts(), siteServices(), sitePlatforms()])
  const cp = caseStudyPageCopy(copy)
  const sp = copy.servicePage ?? {}
  const path = `/case-studies/${study.slug}`
  const sector = typeof study.sector === 'object' && study.sector ? (study.sector as Industry) : null
  const services = publicOnLive(docs<Service>(study.services))
  const platforms = publicOnLive(docs<Platform>(study.platforms))
  const results = (study.results ?? []).filter((r) => r.figure && r.label && (isStaging() || r.clientConfirmed))
  const quote = study.quote?.text?.trim() ? study.quote : null
  const bookCall = label(sp.bookCall) && label(sp.bookCallHref) ? { label: sp.bookCall!, href: sp.bookCallHref! } : null

  const story = [
    { key: 'challenge', title: cp.challengeHeading, body: study.challenge },
    { key: 'approach', title: cp.approachHeading, body: study.approach },
    { key: 'outcome', title: cp.outcomeHeading, body: study.solution },
  ].filter((s) => s.body?.trim())

  const sections: Section[] = []
  if (story.length) {
    const titled = story.every((s) => s.title)
    sections.push({
      key: 'story',
      render: (surface) => (
        <Band surface={surface} id="story">
          {titled ? (
            <DeliveryTrack steps={story.map((s) => ({ key: s.key, title: s.title!, body: s.body }))} />
          ) : (
            <div className="max-w-[45rem] grid gap-6 text-[17px] leading-[1.7]">
              {story.map((s) => (
                <p key={s.key}>{s.body}</p>
              ))}
            </div>
          )}
        </Band>
      ),
    })
  }
  if (results.length) {
    sections.push({
      key: 'results',
      render: (surface) => (
        <Band surface={surface} id="results" headingId={cp.resultsHeading ? 'results-title' : undefined}>
          {cp.resultsHeading && <SectionHead heading={cp.resultsHeading} id="results-title" className="mb-12 lg:mb-16" />}
          <RuledGrid items={results.map((r, i) => ({ key: r.id ?? String(i), title: r.figure, line: r.label }))} />
        </Band>
      ),
    })
  }
  if (quote) {
    sections.push({
      key: 'quote',
      render: (surface) => (
        <Band surface={surface} id="quote">
          <TestimonialCard quote={quote.text!} role={quote.role} company={study.client} className="max-w-[56rem]" />
        </Band>
      ),
    })
  }
  const related = [
    ...services.map((s) => ({ key: `s-${s.id}`, title: s.title, line: s.outcome, href: `/services/${s.slug}`, icon: <LucideIcon icon={s.icon} /> })),
    ...platforms.map((p) => ({ key: `p-${p.id}`, title: p.title, line: p.outcome, href: `/platforms/${p.slug}`, icon: <LucideIcon icon={p.icon} /> })),
  ]
  if (related.length && cp.relatedHeading) {
    sections.push({
      key: 'related',
      render: (surface) => (
        <Band surface={surface} id="related" headingId="related-title">
          <SectionHead heading={cp.relatedHeading!} id="related-title" className="mb-12 lg:mb-16" />
          <RuledGrid
            variant="icons"
            items={related}
            links={sector ? { items: [{ key: `i-${sector.id}`, label: sector.title, href: `/industries/${sector.slug}` }] } : null}
          />
        </Band>
      ),
    })
  }
  const form = copy.enquiryForm ? enquiryCopy(copy.enquiryForm) : null
  const ctaHeading = cp.ctaHeading
  if (ctaHeading || form) {
    const interest = copy.enquiryForm ? interestOptions(allServices, allPlatforms, copy.enquiryForm) : []
    const first = services[0]
    sections.push({
      key: 'enquire',
      render: (surface) => (
        <EnquiryBand
          surface={surface}
          id="enquire"
          heading={ctaHeading}
          body={cp.ctaBody}
          bookCall={bookCall}
          phone={facts.phoneMain}
          email={facts.emailEnquiries}
          form={form}
          options={interest}
          defaultInterest={first ? `service:${first.slug}` : 'other'}
        />
      ),
    })
  }

  const surfaces = allocateSurfaces(sections)
  const pageUrl = absoluteUrl(path)
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: study.title,
    ...(study.challenge ? { description: study.challenge } : {}),
    ...(pageUrl ? { url: pageUrl } : {}),
    ...(facts.registeredName ? { publisher: { '@type': 'Organization', name: facts.registeredName } } : {}),
  }

  return (
    <>
      <PageHeader
        breadcrumb={<Breadcrumb section="/case-studies" current={study.title} path={path} />}
        eyebrow={sector?.title ?? label(copy.labels?.caseStudy)}
        title={study.title}
        lead={study.client}
        actions={bookCall ? [bookCall] : []}
        media={toImage(study.image, 'hero')}
      />
      {sections.map((s, i) => (
        <Fragment key={s.key}>{s.render(surfaces[i])}</Fragment>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
    </>
  )
}
