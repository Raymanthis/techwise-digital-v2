import { Mail, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment, type ReactNode } from 'react'

import { EnquiryForm, type EnquiryCopy } from '@/components/forms/EnquiryForm'
import { allocateSurfaces, Band } from '@/components/page/Band'
import { absoluteUrl, Breadcrumb, jsonLd } from '@/components/page/Breadcrumb'
import { PageHeader } from '@/components/page/PageHeader'
import { CaseStudyCard, TestimonialCard } from '@/components/patterns/Cards'
import { Deliverables } from '@/components/patterns/Deliverables'
import { DeliveryTrack } from '@/components/patterns/DeliveryTrack'
import { FaqList, faqStructuredData } from '@/components/patterns/FaqList'
import { IndexRow } from '@/components/patterns/IndexRow'
import { SectionHead } from '@/components/patterns/SectionHead'
import { SignList } from '@/components/patterns/SignList'
import { TiersTable, type TierRow } from '@/components/patterns/TiersTable'
import { ButtonLink } from '@/components/ui/Button'
import { LucideIcon } from '@/components/ui/LucideIcon'
import type { SelectOption } from '@/components/ui/Select'
import { getSeoDefaults, getServiceBySlug, listServices } from '@/lib/cms'
import { mediaSrc } from '@/lib/cms/media'
import { isStaging } from '@/lib/site-mode'
import { caseCard } from '@/lib/view/case-study'
import { fill, label } from '@/lib/view/copy'
import { toImage } from '@/lib/view/image'
import { optionLabel, OPTIONS } from '@/lib/view/options'
import { siteCopy, siteFacts, sitePlatforms, siteServices } from '@/lib/view/site'
import type { CaseStudy, Faq, Industry, Platform, Service, SiteCopy, SupportTier } from '@/payload-types'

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

/** The enquiry form's choices: services and platforms in groups, then training and "something else". */
function interestOptions(services: Service[], platforms: Platform[], ef: NonNullable<SiteCopy['enquiryForm']>): SelectOption[] {
  return [
    ...(label(ef.interestServices) ? services.map((s) => ({ value: `service:${s.slug}`, label: s.title, group: ef.interestServices! })) : []),
    ...(label(ef.interestPlatforms) ? platforms.map((p) => ({ value: `platform:${p.slug}`, label: p.title, group: ef.interestPlatforms! })) : []),
    ...(label(ef.interestTraining) ? [{ value: 'training', label: ef.interestTraining! }] : []),
    ...(label(ef.interestOther) ? [{ value: 'other', label: ef.interestOther! }] : []),
  ]
}

function enquiryCopy(ef: NonNullable<SiteCopy['enquiryForm']>): EnquiryCopy {
  const pick = <K extends keyof typeof ef>(k: K) => (typeof ef[k] === 'string' ? label(ef[k] as string) : undefined)
  const e = ef.errors ?? {}
  return {
    nameLabel: pick('nameLabel'),
    companyLabel: pick('companyLabel'),
    emailLabel: pick('emailLabel'),
    phoneLabel: pick('phoneLabel'),
    interestLabel: pick('interestLabel'),
    interestPlaceholder: pick('interestPlaceholder'),
    messageLabel: pick('messageLabel'),
    messagePlaceholder: pick('messagePlaceholder'),
    optional: pick('optional'),
    consent: pick('consent'),
    privacyLabel: pick('privacyLabel'),
    privacyHref: pick('privacyHref'),
    button: pick('button'),
    sending: pick('sending'),
    successHeading: pick('successHeading'),
    successBody: pick('successBody'),
    errors: Object.fromEntries(Object.entries(e).filter(([k, v]) => k !== 'id' && typeof v === 'string' && v.trim())),
  }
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
        <Band surface={surface} id={ids.signs} headingId={h('signs')} className="grid gap-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-4">
            <h2 id={h('signs')} className="text-h2 max-w-[12ch] lg:sticky lg:top-[96px]">
              {sp.signsHeading}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <SignList items={signs.map((s, i) => ({ key: s.id ?? String(i), text: s.text }))} />
          </div>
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
    const both = platformCol && industryCol
    sections.push({
      key: 'links',
      render: (surface) => (
        <Band surface={surface} id={platformCol ? ids.platforms : ids.industries} headingId={platformCol ? h('platforms') : h('industries')} className={`grid gap-x-10 gap-y-16 ${both ? 'lg:grid-cols-2' : ''}`}>
          {platformCol && (
            <div className={`min-w-0 ${both ? '' : 'lg:w-2/3'}`}>
              <h2 id={h('platforms')} className="text-h2 mb-10">
                {sp.platformsHeading}
              </h2>
              <ul className="border-t hairline">
                {platforms.map((p) => (
                  <li key={p.id} className="border-b hairline">
                    <IndexRow href={`/platforms/${p.slug}`} icon={p.icon} title={p.title} line={p.navSummary} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          {industryCol && (
            <div id={platformCol ? ids.industries : undefined} className={`min-w-0 ${both ? '' : 'lg:w-2/3'}`}>
              <h2 id={h('industries')} className="text-h2 mb-10">
                {sp.industriesHeading}
              </h2>
              <ul className="border-t hairline">
                {industries.map((i) => (
                  <li key={i.id} className="border-b hairline">
                    <IndexRow href={`/industries/${i.slug}`} icon={i.icon} title={i.title} />
                  </li>
                ))}
              </ul>
            </div>
          )}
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
          <ul className={`grid gap-4 ${options.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {options.map((o, i) => (
              <li key={o.id ?? i} className="card p-7 lg:p-8 flex flex-col">
                <span className="caps-micro muted tabular-nums" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-8 text-h3">{o.title}</h3>
                {o.body && <p className="mt-4 text-[15px] muted leading-relaxed">{o.body}</p>}
                {o.cta && (
                  <div className="mt-auto pt-8">
                    <ButtonLink href={`#${ids.enquire}`} variant="outline" size="sm" data-engagement={o.title}>
                      {o.cta}
                    </ButtonLink>
                  </div>
                )}
              </li>
            ))}
          </ul>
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
        <Band surface={surface} id={ids.faqs} headingId={h('faqs')} className="grid gap-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-4">
            <h2 id={h('faqs')} className="text-h2 max-w-[12ch] lg:sticky lg:top-[96px]">
              {sp.faqHeading}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={faqs} />
          </div>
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
        <Band surface={surface} id={ids.enquire} headingId={ctaHeading ? h('enquire') : undefined} className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5 flex flex-col">
            {ctaHeading && (
              <h2 id={h('enquire')} className="text-h2 max-w-[18ch]">
                {ctaHeading}
              </h2>
            )}
            {sp.ctaBody && <p className="mt-6 text-lead muted max-w-[40ch]">{sp.ctaBody}</p>}
            {bookCall && (
              <div className="mt-10">
                <ButtonLink href={bookCall.href} variant="outline">
                  {bookCall.label}
                </ButtonLink>
              </div>
            )}
            {(facts.phoneMain || facts.emailEnquiries) && (
              <ul className="mt-auto pt-12 grid gap-3 text-[15px]">
                {facts.phoneMain && (
                  <li>
                    <a href={`tel:${facts.phoneMain.replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-3 prose-link no-underline hover:underline">
                      <Phone size={16} aria-hidden /> {facts.phoneMain}
                    </a>
                  </li>
                )}
                {facts.emailEnquiries && (
                  <li>
                    <a href={`mailto:${facts.emailEnquiries}`} className="inline-flex items-center gap-3 prose-link no-underline hover:underline">
                      <Mail size={16} aria-hidden /> {facts.emailEnquiries}
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>
          {form && (
            <div className="lg:col-span-7">
              <div className="enquiry-card">
                <EnquiryForm copy={form} options={interest} defaultInterest={`service:${service.slug}`} />
              </div>
            </div>
          )}
        </Band>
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
