import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment, type ReactNode } from 'react'

import { allocateSurfaces, Band } from '@/components/page/Band'
import { absoluteUrl, Breadcrumb, jsonLd } from '@/components/page/Breadcrumb'
import { PageHeader } from '@/components/page/PageHeader'
import { CaseStudyCard } from '@/components/patterns/Cards'
import { ComplianceNotes } from '@/components/patterns/ComplianceNotes'
import { EnquiryBand } from '@/components/patterns/EnquiryBand'
import { FaqList, faqStructuredData } from '@/components/patterns/FaqList'
import { IndexColumns, type IndexGroup } from '@/components/patterns/IndexColumns'
import { AnswerList } from '@/components/patterns/ProblemList'
import { RuledGrid } from '@/components/patterns/RuledGrid'
import { Scenarios } from '@/components/patterns/Scenarios'
import { SectionHead } from '@/components/patterns/SectionHead'
import { StickySplit, stickySplitGrid } from '@/components/patterns/StickySplit'
import { AccordionWithMedia } from '@/components/ui/interactive'
import { LucideIcon } from '@/components/ui/LucideIcon'
import { getIndustryBySlug, getSeoDefaults, listIndustries } from '@/lib/cms'
import { mediaSrc } from '@/lib/cms/media'
import { isStaging } from '@/lib/site-mode'
import { caseCard } from '@/lib/view/case-study'
import { fill, label } from '@/lib/view/copy'
import { enquiryCopy, interestOptions } from '@/lib/view/enquiry'
import { toImage } from '@/lib/view/image'
import { industrySequence } from '@/lib/view/industry-layout'
import { optionLabel, OPTIONS } from '@/lib/view/options'
import { siteCopy, siteFacts, sitePlatforms, siteServices } from '@/lib/view/site'
import type { CaseStudy, Faq, Platform, Service } from '@/payload-types'

type Params = { slug: string }

const docs = <T extends { id: number }>(values: (number | T)[] | null | undefined): T[] =>
  (values ?? []).filter((v): v is T => typeof v === 'object' && v !== null)

/** On the live site a related record must be published; staging shows drafts too. */
const publicOnLive = <T extends { _status?: 'draft' | 'published' | null }>(items: T[]): T[] =>
  isStaging() ? items : items.filter((d) => (d._status ?? 'published') === 'published')

/** Case studies are "hidden until real" (PRD §9): the live site shows only those the client has made real. */
const realOnLive = <T extends { isSample?: boolean | null }>(items: T[]): T[] => (isStaging() ? items : items.filter((d) => d.isSample === false))

/** Compliance notes still flagged for the client's review are staging-only; the live site shows the confirmed ones. */
const confirmedOnLive = <T extends { requiresClientReview?: boolean | null }>(items: T[]): T[] => (isStaging() ? items : items.filter((d) => !d.requiresClientReview))

export async function generateStaticParams(): Promise<Params[]> {
  return (await listIndustries()).map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const [industry, seo] = await Promise.all([getIndustryBySlug(slug), getSeoDefaults()])
  if (!industry) return {}
  const description = industry.seo?.description || industry.summary || seo.defaultDescription || undefined
  const image = mediaSrc(industry.seo?.image, 'hero') ?? mediaSrc(industry.image, 'hero') ?? mediaSrc(seo.shareCard?.image, 'hero')
  return {
    // A written SEO title already carries the site name; the sector name alone takes the site's template.
    title: industry.seo?.title ? { absolute: industry.seo.title } : industry.title,
    ...(description ? { description } : {}),
    alternates: { canonical: `/industries/${industry.slug}` },
    ...(image ? { openGraph: { images: [{ url: image }] } } : {}),
  }
}

type Section = { key: string; ink?: boolean; render: (surface: 'paper' | 'white' | 'ink') => ReactNode }

export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const industry = await getIndustryBySlug(slug)
  if (!industry) notFound()

  const [copy, facts, allServices, allPlatforms] = await Promise.all([siteCopy(), siteFacts(), siteServices(), sitePlatforms()])
  const ip = copy.industryPage ?? {}
  const sp = copy.servicePage ?? {}
  const path = `/industries/${industry.slug}`

  const challenges = (industry.challenges ?? []).filter((c) => c.title?.trim())
  const scenarios = (industry.scenarios ?? []).filter((s) => s.title?.trim())
  const rules = confirmedOnLive((industry.compliance ?? []).filter((c) => c.label?.trim()))
  const services = publicOnLive(docs<Service>(industry.services))
  const platforms = publicOnLive(docs<Platform>(industry.platforms))
  const study = realOnLive(publicOnLive(docs<CaseStudy>(industry.caseStudies)))[0]
  const faqs = publicOnLive(docs<Faq>(industry.faqs))

  const card = study ? caseCard(study, copy) : null
  const bookCall = label(sp.bookCall) && label(sp.bookCallHref) ? { label: sp.bookCall!, href: sp.bookCallHref! } : null
  const challengesHeading = fill(ip.challengesHeading, { industry: industry.title })
  const ctaHeading = fill(ip.ctaHeading, { industry: industry.title })
  const scenarioLabel = label(ip.scenarioLabel)

  const ids = { challenges: 'challenges', scenarios: 'scenarios', compliance: 'compliance', services: 'services', platforms: 'platforms', work: 'related-work', faqs: 'faqs', enquire: 'enquire' }
  const h = (key: keyof typeof ids) => `${ids[key]}-title`

  const sequence = industrySequence(industry.slug, industry.group, { rules: rules.length > 0 && Boolean(label(ip.complianceHeading)) })
  const sections: Section[] = []

  for (const item of sequence) {
    switch (item.code) {
      case 'challenges': {
        if (!challenges.length || !challengesHeading) break
        const rows = challenges.map((c, i) => ({ key: c.id ?? String(i), title: c.title, body: c.body }))
        sections.push({
          key: 'challenges',
          ink: item.ink,
          render: (surface) => (
            <Band surface={surface} id={ids.challenges} headingId={h('challenges')}>
              <SectionHead heading={challengesHeading} id={h('challenges')} className="mb-12 lg:mb-14" />
              {item.variant === 'answer' ? (
                <AnswerList items={rows.map((r) => ({ key: r.key, problem: r.title, answer: r.body }))} />
              ) : item.variant === 'plain' ? (
                <AccordionWithMedia items={rows.map((r) => ({ title: r.title, body: r.body ? <p className="text-[15px] muted">{r.body}</p> : undefined }))} />
              ) : (
                <RuledGrid variant="pairs" items={rows.map((r) => ({ key: r.key, title: r.title, line: r.body }))} />
              )}
            </Band>
          ),
        })
        break
      }
      case 'scenarios': {
        if (!scenarios.length || !scenarioLabel || !label(ip.scenariosHeading)) break
        sections.push({
          key: 'scenarios',
          ink: item.ink,
          render: (surface) => (
            <Band surface={surface} id={ids.scenarios} headingId={h('scenarios')}>
              <SectionHead heading={ip.scenariosHeading!} intro={ip.scenariosNote} id={h('scenarios')} className="mb-12 lg:mb-14" />
              <Scenarios
                items={scenarios.map((s, i) => ({ key: s.id ?? String(i), title: s.title, body: s.body }))}
                label={scenarioLabel}
                variant={item.variant}
                name={ip.scenariosHeading!}
              />
            </Band>
          ),
        })
        break
      }
      case 'compliance': {
        if (!rules.length || !label(ip.complianceHeading)) break
        const notes = rules.map((c, i) => ({ key: c.id ?? String(i), label: c.label, body: c.body }))
        sections.push({
          key: 'compliance',
          render: (surface) =>
            item.variant === 'boxed' ? (
              <Band surface={surface} id={ids.compliance} headingId={h('compliance')}>
                <SectionHead heading={ip.complianceHeading!} id={h('compliance')} className="mb-12 lg:mb-14" />
                <ComplianceNotes items={notes} note={ip.complianceNote} variant="boxed" />
              </Band>
            ) : (
              <Band surface={surface} id={ids.compliance} headingId={h('compliance')} className={stickySplitGrid}>
                <StickySplit heading={ip.complianceHeading!} headingId={h('compliance')}>
                  <ComplianceNotes items={notes} note={ip.complianceNote} />
                </StickySplit>
              </Band>
            ),
        })
        break
      }
      case 'fit': {
        const serviceCol = services.length > 0 && label(ip.servicesHeading)
        const platformCol = platforms.length > 0 && label(ip.platformsHeading)
        if (!serviceCol && !platformCol) break
        const icons = item.variant === 'icons' && serviceCol
        sections.push({
          key: 'fit',
          render: (surface) =>
            icons ? (
              <Band surface={surface} id={ids.services} headingId={h('services')}>
                <SectionHead heading={ip.servicesHeading!} id={h('services')} className="mb-12 lg:mb-14" />
                <RuledGrid
                  variant="icons"
                  items={services.map((s) => ({ key: String(s.id), title: s.title, line: s.navSummary, href: `/services/${s.slug}`, icon: <LucideIcon icon={s.icon} /> }))}
                  links={{ label: label(ip.platformsHeading), items: platforms.map((p) => ({ key: String(p.id), label: p.title, href: `/platforms/${p.slug}` })) }}
                />
              </Band>
            ) : (
              <Band surface={surface} id={platformCol ? ids.platforms : ids.services} headingId={platformCol ? h('platforms') : h('services')}>
                <IndexColumns variant="lists" groups={fitLists({ platforms: platformCol ? platforms : [], services: serviceCol ? services : [], ip, h, ids })} />
              </Band>
            ),
        })
        break
      }
      case 'work': {
        if (!card || !label(ip.caseStudyHeading)) break
        sections.push({
          key: 'work',
          render: (surface) => (
            <Band surface={surface} id={ids.work} headingId={h('work')}>
              <SectionHead heading={ip.caseStudyHeading!} id={h('work')} className="mb-12 lg:mb-14" />
              <CaseStudyCard data={card} />
            </Band>
          ),
        })
        break
      }
      case 'faqs': {
        if (!faqs.length || !label(ip.faqHeading)) break
        sections.push({
          key: 'faqs',
          render: (surface) => (
            <Band surface={surface} id={ids.faqs} headingId={h('faqs')} className={stickySplitGrid}>
              <StickySplit heading={ip.faqHeading!} headingId={h('faqs')}>
                <FaqList faqs={faqs} />
              </StickySplit>
            </Band>
          ),
        })
        break
      }
      case 'enquire': {
        const form = copy.enquiryForm ? enquiryCopy(copy.enquiryForm) : null
        if (!ctaHeading && !form) break
        const interest = copy.enquiryForm ? interestOptions(allServices, allPlatforms, copy.enquiryForm) : []
        sections.push({
          key: 'enquire',
          render: (surface) => (
            <EnquiryBand
              surface={surface}
              id={ids.enquire}
              heading={ctaHeading}
              body={ip.ctaBody}
              bookCall={bookCall}
              phone={facts.phoneMain}
              email={facts.emailEnquiries}
              form={form}
              options={interest}
              defaultInterest="other"
            />
          ),
        })
        break
      }
    }
  }

  const surfaces = allocateSurfaces(sections)
  const groupLabel = optionLabel(OPTIONS.industryGroup, industry.group)

  return (
    <>
      <PageHeader
        breadcrumb={<Breadcrumb section="/industries" current={industry.title} path={path} />}
        eyebrow={groupLabel}
        icon={industry.icon ? <LucideIcon icon={industry.icon} /> : undefined}
        title={industry.title}
        lead={industry.summary}
        actions={bookCall ? [bookCall] : []}
        media={toImage(industry.image, 'hero')}
      />
      {sections.map((s, i) => (
        <Fragment key={s.key}>{s.render(surfaces[i])}</Fragment>
      ))}
      {faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqStructuredData(faqs)) }} />}
    </>
  )
}

/** The platforms and services lists of an industry's "fits" band, each named by its own heading. */
function fitLists({
  platforms,
  services,
  ip,
  h,
  ids,
}: {
  platforms: Platform[]
  services: Service[]
  ip: NonNullable<Awaited<ReturnType<typeof siteCopy>>['industryPage']>
  h: (key: 'platforms' | 'services') => string
  ids: { platforms: string; services: string }
}): IndexGroup[] {
  const lists: IndexGroup[] = []
  if (platforms.length)
    lists.push({
      key: 'platforms',
      label: ip.platformsHeading!,
      headingId: h('platforms'),
      items: platforms.map((p) => ({ key: p.id, href: `/platforms/${p.slug}`, icon: p.icon, title: p.title, line: p.navSummary })),
    })
  if (services.length)
    lists.push({
      key: 'services',
      label: ip.servicesHeading!,
      headingId: h('services'),
      id: platforms.length ? ids.services : undefined,
      items: services.map((s) => ({ key: s.id, href: `/services/${s.slug}`, icon: s.icon, title: s.title, line: s.navSummary })),
    })
  return lists
}
