import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment, type ReactNode } from 'react'

import { allocateSurfaces, Band } from '@/components/page/Band'
import { absoluteUrl, Breadcrumb, jsonLd } from '@/components/page/Breadcrumb'
import { PageHeader } from '@/components/page/PageHeader'
import { CaseStudyCard, TestimonialCard } from '@/components/patterns/Cards'
import { Deliverables } from '@/components/patterns/Deliverables'
import { DeliveryTrack } from '@/components/patterns/DeliveryTrack'
import { EnquiryBand } from '@/components/patterns/EnquiryBand'
import { FaqList, faqStructuredData } from '@/components/patterns/FaqList'
import { IndexColumns, type IndexGroup } from '@/components/patterns/IndexColumns'
import { OptionCards } from '@/components/patterns/OptionCards'
import { SectionHead } from '@/components/patterns/SectionHead'
import { SignList } from '@/components/patterns/SignList'
import { StickySplit, stickySplitGrid } from '@/components/patterns/StickySplit'
import { TiersTable, type TierRow } from '@/components/patterns/TiersTable'
import { LucideIcon } from '@/components/ui/LucideIcon'
import { getSeoDefaults, getServiceBySlug, listServices } from '@/lib/cms'
import { mediaSrc } from '@/lib/cms/media'
import { isStaging } from '@/lib/site-mode'
import { caseCard } from '@/lib/view/case-study'
import { fill, label } from '@/lib/view/copy'
import { enquiryCopy, interestOptions } from '@/lib/view/enquiry'
import { toImage } from '@/lib/view/image'
import { optionLabel, OPTIONS } from '@/lib/view/options'
import { siteCopy, siteFacts, sitePlatforms, siteServices } from '@/lib/view/site'
import type { CaseStudy, Faq, Industry, Platform, SiteCopy, SupportTier } from '@/payload-types'

type Params = { slug: string }

const docs = <T extends { id: number }>(values: (number | T)[] | null | undefined): T[] =>
  (values ?? []).filter((v): v is T => typeof v === 'object' && v !== null)

/** On the live site a related record must be published; staging shows drafts too. */
const publicOnLive = <T extends { _status?: 'draft' | 'published' | null }>(items: T[]): T[] =>
  isStaging() ? items : items.filter((d) => (d._status ?? 'published') === 'published')

/** Case studies are "hidden until real" (PRD §9): the live site shows only those the client has made real. */
const realOnLive = <T extends { isSample?: boolean | null }>(items: T[]): T[] => (isStaging() ? items : items.filter((d) => d.isSample === false))

export async function generateStaticParams(): Promise<Params[]> {
  return (await listServices()).map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const [service, seo] = await Promise.all([getServiceBySlug(slug), getSeoDefaults()])
  if (!service) return {}
  const description = service.seo?.description || service.outcome || seo.defaultDescription || undefined
  const image = mediaSrc(service.seo?.image, 'hero') ?? mediaSrc(service.image, 'hero') ?? mediaSrc(seo.shareCard?.image, 'hero')
  return {
    // A written SEO title already carries the site name; the service name alone takes the site's template.
    title: service.seo?.title ? { absolute: service.seo.title } : service.title,
    ...(description ? { description } : {}),
    alternates: { canonical: `/services/${service.slug}` },
    ...(image ? { openGraph: { images: [{ url: image }] } } : {}),
  }
}

/** Support plans: the Site copy row names, the tiers' values; rows whose figures are all hidden are left out. */
function tierRows(tiers: SupportTier[], names: NonNullable<NonNullable<SiteCopy['servicePage']>['tierRows']>): { rows: TierRow[]; figuresHidden: boolean } {
  const rows: TierRow[] = []
  let figuresHidden = false
  const text = (name: string | null | undefined, values: (string | null | undefined)[], sub = false) => {
    if (!label(name)) return
    if (values.every((v) => !v)) return void (figuresHidden = true)
    rows.push({ kind: 'text', label: name!, values: values.map((v) => v ?? null), sub })
  }
  const check = (name: string | null | undefined, values: (boolean | null | undefined)[]) => {
    if (label(name)) rows.push({ kind: 'check', label: name!, values: values.map(Boolean) })
  }
  text(names.hoursOfCover, tiers.map((t) => t.hoursOfCover))
  const targets = (['p1', 'p2', 'p3'] as const).map((p) => ({ name: names[p], values: tiers.map((t) => t.responseTargets?.[p]) }))
  const shown = targets.filter((t) => label(t.name) && t.values.some(Boolean))
  if (targets.some((t) => t.values.every((v) => !v))) figuresHidden = true
  if (shown.length && label(names.responseTargets)) {
    rows.push({ kind: 'group', label: names.responseTargets! })
    shown.forEach((t) => text(t.name, t.values, true))
  }
  check(names.accountManagement, tiers.map((t) => t.accountManagement))
  check(names.quarterlyReview, tiers.map((t) => t.quarterlyReview))
  check(names.proactiveMonitoring, tiers.map((t) => t.proactiveMonitoring))
  check(names.securityAudit, tiers.map((t) => t.securityAudit))
  text(names.priceFrom, tiers.map((t) => t.priceFrom))
  return { rows, figuresHidden }
}

type Section = { key: string; ink?: boolean; render: (surface: 'paper' | 'white' | 'ink') => ReactNode }

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const service = await getServiceBySlug(slug)
  if (!service) notFound()

  const [copy, facts, allServices, allPlatforms] = await Promise.all([siteCopy(), siteFacts(), siteServices(), sitePlatforms()])
  const sp = copy.servicePage ?? {}
  const path = `/services/${service.slug}`

  const signs = (service.isThisYou ?? []).filter((s) => s.text?.trim())
  const deliverables = (service.deliverables ?? []).filter((d) => d.title?.trim())
  const steps = (service.deliverySteps ?? []).filter((s) => s.title?.trim())
  const platforms = publicOnLive(docs<Platform>(service.platforms))
  const industries = publicOnLive(docs<Industry>(service.industries))
  const options = (service.engagementOptions ?? []).filter((o) => o.title?.trim())
  const tiers = publicOnLive(docs<SupportTier>(service.supportTiers)).sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  const study = realOnLive(publicOnLive(docs<CaseStudy>(service.caseStudies)))[0]
  const faqs = publicOnLive(docs<Faq>(service.faqs))
  const managed = service.group === 'managed-services'

  const bookCall = label(sp.bookCall) && label(sp.bookCallHref) ? { label: sp.bookCall!, href: sp.bookCallHref! } : null
  const ctaHeading = fill(sp.ctaHeading, { service: service.title })
  const card = study ? caseCard(study, copy) : null
  const studyQuote = study?.quote?.text?.trim() ? study.quote : null
  const tierTable = managed && tiers.length > 0 && sp.tierRows ? tierRows(tiers, sp.tierRows) : null

  const ids = { signs: 'signs', included: 'included', delivery: 'delivery', platforms: 'platforms', industries: 'industries', ways: 'ways-to-work', work: 'related-work', faqs: 'faqs', enquire: 'enquire' }
  const h = (key: keyof typeof ids) => `${ids[key]}-title`

  const sections: Section[] = []

  if (signs.length && label(sp.signsHeading)) {
    sections.push({
      key: 'signs',
      render: (surface) => (
        <Band surface={surface} id={ids.signs} headingId={h('signs')} className={stickySplitGrid}>
          <StickySplit heading={sp.signsHeading!} headingId={h('signs')}>
            <SignList items={signs.map((s, i) => ({ key: s.id ?? String(i), text: s.text }))} />
          </StickySplit>
        </Band>
      ),
    })
  }

  if (deliverables.length && label(sp.includedHeading)) {
    sections.push({
      key: 'included',
      render: (surface) => (
        <Band surface={surface} id={ids.included} headingId={h('included')}>
          <SectionHead heading={sp.includedHeading!} id={h('included')} className="mb-12 lg:mb-16" />
          <Deliverables items={deliverables.map((d, i) => ({ key: d.id ?? String(i), title: d.title, line: d.line }))} />
        </Band>
      ),
    })
  }

  if (steps.length && label(sp.deliveryHeading)) {
    sections.push({
      key: 'delivery',
      ink: true,
      render: (surface) => (
        <Band surface={surface} id={ids.delivery} headingId={h('delivery')}>
          <SectionHead heading={sp.deliveryHeading!} id={h('delivery')} className="mb-14 lg:mb-20" />
          <DeliveryTrack
            steps={steps.map((s, i) => ({
              key: s.id ?? String(i),
              title: s.title,
              body: s.body,
              ...(s.durationConfirmed && s.duration && label(sp.durationLabel) ? { meta: { label: sp.durationLabel!, value: s.duration } } : {}),
            }))}
          />
        </Band>
      ),
    })
  }

  const platformCol = platforms.length > 0 && label(sp.platformsHeading)
  const industryCol = industries.length > 0 && label(sp.industriesHeading)
  if (platformCol || industryCol) {
    const lists: IndexGroup[] = []
    if (platformCol)
      lists.push({
        key: 'platforms',
        label: sp.platformsHeading!,
        headingId: h('platforms'),
        items: platforms.map((p) => ({ key: p.id, href: `/platforms/${p.slug}`, icon: p.icon, title: p.title, line: p.navSummary })),
      })
    if (industryCol)
      lists.push({
        key: 'industries',
        label: sp.industriesHeading!,
        headingId: h('industries'),
        id: platformCol ? ids.industries : undefined,
        items: industries.map((i) => ({ key: i.id, href: `/industries/${i.slug}`, icon: i.icon, title: i.title })),
      })
    sections.push({
      key: 'links',
      render: (surface) => (
        <Band surface={surface} id={platformCol ? ids.platforms : ids.industries} headingId={platformCol ? h('platforms') : h('industries')}>
          <IndexColumns variant="lists" groups={lists} />
        </Band>
      ),
    })
  }

  if (managed && tierTable && tierTable.rows.length && label(sp.tiersHeading)) {
    const note = tierTable.figuresHidden ? label(sp.tiersNote) : undefined
    sections.push({
      key: 'tiers',
      render: (surface) => (
        <Band surface={surface} id={ids.ways} headingId={h('ways')}>
          <SectionHead heading={sp.tiersHeading!} intro={sp.tiersIntro} id={h('ways')} className="mb-12 lg:mb-16" />
          <TiersTable
            caption={sp.tiersHeading!}
            corner={service.title}
            tiers={tiers.map((t) => ({ key: String(t.id), name: t.name, recommended: Boolean(t.recommended) }))}
            rows={tierTable.rows}
            labels={{ included: label(sp.tierRows?.included), notIncluded: label(sp.tierRows?.notIncluded), recommended: label(sp.tiersRecommended) }}
          />
          {note && <p className="mt-6 text-[14px] muted max-w-[60ch]">{note}</p>}
        </Band>
      ),
    })
  } else if (!managed && options.length && label(sp.engagementHeading)) {
    sections.push({
      key: 'ways',
      render: (surface) => (
        <Band surface={surface} id={ids.ways} headingId={h('ways')}>
          <SectionHead heading={sp.engagementHeading!} id={h('ways')} className="mb-12 lg:mb-16" />
          <OptionCards items={options.map((o, i) => ({ key: o.id ?? String(i), title: o.title, body: o.body, cta: o.cta, href: `#${ids.enquire}` }))} />
        </Band>
      ),
    })
  }

  if (card && label(sp.caseStudyHeading)) {
    sections.push({
      key: 'work',
      render: (surface) => (
        <Band surface={surface} id={ids.work} headingId={h('work')}>
          <SectionHead heading={sp.caseStudyHeading!} id={h('work')} className="mb-12 lg:mb-16" />
          <div className="grid gap-4 lg:grid-cols-12">
            <CaseStudyCard data={card} className={studyQuote ? 'lg:col-span-7' : 'lg:col-span-12'} />
            {studyQuote && <TestimonialCard quote={studyQuote.text!} role={studyQuote.role} className="lg:col-span-5" />}
          </div>
        </Band>
      ),
    })
  }

  if (faqs.length && label(sp.faqHeading)) {
    sections.push({
      key: 'faqs',
      render: (surface) => (
        <Band surface={surface} id={ids.faqs} headingId={h('faqs')} className={stickySplitGrid}>
          <StickySplit heading={sp.faqHeading!} headingId={h('faqs')}>
            <FaqList faqs={faqs} />
          </StickySplit>
        </Band>
      ),
    })
  }

  const form = copy.enquiryForm ? enquiryCopy(copy.enquiryForm) : null
  if (ctaHeading || form) {
    const interest = copy.enquiryForm ? interestOptions(allServices, allPlatforms, copy.enquiryForm) : []
    sections.push({
      key: 'enquire',
      render: (surface) => (
        <EnquiryBand
          surface={surface}
          id={ids.enquire}
          heading={ctaHeading}
          body={sp.ctaBody}
          bookCall={bookCall}
          phone={facts.phoneMain}
          email={facts.emailEnquiries}
          form={form}
          options={interest}
          defaultInterest={`service:${service.slug}`}
        />
      ),
    })
  }

  const surfaces = allocateSurfaces(sections)
  const groupLabel = optionLabel(OPTIONS.serviceGroup, service.group)
  const provider = facts.registeredName
  const site = absoluteUrl('/')
  const pageUrl = absoluteUrl(path)
  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    ...(service.outcome ? { description: service.outcome } : {}),
    ...(groupLabel ? { serviceType: groupLabel } : {}),
    ...(pageUrl ? { url: pageUrl } : {}),
    ...(provider
      ? {
          provider: {
            '@type': 'Organization',
            name: provider,
            ...(site ? { url: site } : {}),
            ...(facts.phoneMain ? { telephone: facts.phoneMain } : {}),
            ...(facts.emailEnquiries ? { email: facts.emailEnquiries } : {}),
          },
        }
      : {}),
  }

  return (
    <>
      <PageHeader
        breadcrumb={<Breadcrumb section="/services" current={service.title} path={path} />}
        eyebrow={groupLabel}
        icon={service.icon ? <LucideIcon icon={service.icon} /> : undefined}
        title={service.title}
        lead={service.outcome}
        actions={bookCall ? [bookCall] : []}
        media={toImage(service.image, 'hero')}
      />
      {sections.map((s, i) => (
        <Fragment key={s.key}>{s.render(surfaces[i])}</Fragment>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceLd) }} />
      {faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqStructuredData(faqs)) }} />}
    </>
  )
}
