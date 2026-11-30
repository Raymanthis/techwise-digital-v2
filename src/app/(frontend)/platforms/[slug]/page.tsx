import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment, type ReactNode } from 'react'

import { allocateSurfaces, Band } from '@/components/page/Band'
import { Breadcrumb, jsonLd } from '@/components/page/Breadcrumb'
import { PageHeader } from '@/components/page/PageHeader'
import { CommandRows } from '@/components/patterns/CommandRows'
import { EnquiryBand } from '@/components/patterns/EnquiryBand'
import { FamilyChip, FamilyMap } from '@/components/patterns/FamilyMap'
import { FaqList, faqStructuredData } from '@/components/patterns/FaqList'
import { FirstStep } from '@/components/patterns/FirstStep'
import { IndexColumns } from '@/components/patterns/IndexColumns'
import { AnswerList, ProblemList } from '@/components/patterns/ProblemList'
import { RelatedList, type RelatedItem } from '@/components/patterns/RelatedList'
import { RuledGrid } from '@/components/patterns/RuledGrid'
import { SectionHead } from '@/components/patterns/SectionHead'
import { SignList } from '@/components/patterns/SignList'
import { StickySplit, stickySplitGrid } from '@/components/patterns/StickySplit'
import { ActionLink } from '@/components/ui/Button'
import { AccordionWithMedia } from '@/components/ui/interactive'
import { LucideIcon } from '@/components/ui/LucideIcon'
import { Tag } from '@/components/ui/Tag'
import { CtaBandBlock } from '@/blocks/render/CtaBand'
import { getPlatformBySlug, getSeoDefaults, listIndustriesUsing, listPlatforms, listProblems } from '@/lib/cms'
import { mediaSrc } from '@/lib/cms/media'
import { isStaging } from '@/lib/site-mode'
import { fill, label } from '@/lib/view/copy'
import { enquiryCopy, interestOptions } from '@/lib/view/enquiry'
import { dayMonthYear } from '@/lib/view/format'
import { optionLabel, OPTIONS } from '@/lib/view/options'
import { platformSequence, wantsInk } from '@/lib/view/platform-layout'
import { siteCopy, siteFacts, siteHowWeWork, sitePlatforms, siteServices } from '@/lib/view/site'
import type { Article, Course, Faq, Industry, Platform, Service } from '@/payload-types'

type Params = { slug: string }

const docs = <T extends { id: number }>(values: (number | T)[] | null | undefined): T[] =>
  (values ?? []).filter((v): v is T => typeof v === 'object' && v !== null)

/** On the live site a related record must be published; staging shows drafts too. */
const publicOnLive = <T extends { _status?: 'draft' | 'published' | null }>(items: T[]): T[] =>
  isStaging() ? items : items.filter((d) => (d._status ?? 'published') === 'published')

export async function generateStaticParams(): Promise<Params[]> {
  return (await listPlatforms()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const [platform, seo] = await Promise.all([getPlatformBySlug(slug), getSeoDefaults()])
  if (!platform) return {}
  const description = platform.seo?.description || platform.outcome || seo.defaultDescription || undefined
  const image = mediaSrc(platform.seo?.image, 'hero') ?? mediaSrc(platform.image, 'hero') ?? mediaSrc(seo.shareCard?.image, 'hero')
  return {
    // A written SEO title already carries the site name; the platform name alone takes the site's template.
    title: platform.seo?.title ? { absolute: platform.seo.title } : platform.title,
    ...(description ? { description } : {}),
    alternates: { canonical: `/platforms/${platform.slug}` },
    ...(image ? { openGraph: { images: [{ url: image }] } } : {}),
  }
}

type Section = { key: string; ink?: boolean; render: (surface: 'paper' | 'white' | 'ink') => ReactNode }

const parentId = (p: Platform) => (typeof p.parent === 'object' && p.parent ? p.parent.id : (p.parent ?? null))

export default async function PlatformPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const platform = await getPlatformBySlug(slug)
  if (!platform) notFound()

  const [copy, facts, allServices, allPlatforms, hww, problemRows, sectorDocs] = await Promise.all([
    siteCopy(),
    siteFacts(),
    siteServices(),
    sitePlatforms(),
    siteHowWeWork(),
    listProblems(),
    listIndustriesUsing(platform.id),
  ])
  const sp = copy.servicePage ?? {}
  const pl = copy.platformPage ?? {}
  const path = `/platforms/${platform.slug}`
  const title = platform.title

  const uses = (platform.uses ?? []).filter((u) => u.problem?.trim())
  const doing = (platform.whatWeDo ?? []).flatMap((w, i) => {
    const service = typeof w.service === 'object' && w.service ? (w.service as Service) : null
    if (!service || !publicOnLive([service]).length) return []
    const verb = optionLabel(OPTIONS.platformVerb, w.verb) ?? w.verb
    return [{ key: w.id ?? String(i), verb, line: w.line, service }]
  })
  const start = platform.whereToStart?.title?.trim() ? platform.whereToStart : null
  const problems = problemRows.filter((p) => p.fix?.kind === 'platform' && p.fix.slug === platform.slug)
  const sectors = publicOnLive(sectorDocs as Industry[])
  const courses = publicOnLive(docs<Course>(platform.courses))
  const articles = publicOnLive(docs<Article>(platform.articles))
  const faqs = publicOnLive(docs<Faq>(platform.faqs))
  const parent = typeof platform.parent === 'object' && platform.parent ? (platform.parent as Platform) : null
  const children = allPlatforms.filter((x) => parentId(x) === platform.id)

  const related: RelatedItem[] = [
    ...courses.map((c) => ({
      key: `c${c.id}`,
      kind: label(pl.courseTag) ?? '',
      title: c.title,
      href: `/training/${c.slug}`,
      meta: [optionLabel(OPTIONS.courseLevel, c.level), c.durationLabel].filter(Boolean).join(' · '),
    })),
    ...articles.map((a) => ({
      key: `a${a.id}`,
      kind: label(pl.articleTag) ?? '',
      title: a.title,
      href: `/insights/${a.slug}`,
      meta: [a.publishedAt ? dayMonthYear(a.publishedAt) : null, a.readingTime ? fill(copy.labels?.readTime, { n: a.readingTime }) : null].filter(Boolean).join(' · '),
    })),
  ]
  const learnHeading = fill(pl.learnHeading, { platform: title })
  const learnBand = related.length >= 2 && Boolean(learnHeading)
  const learnInline = related.length > 0 && !learnBand && Boolean(learnHeading)

  const bookCall = label(sp.bookCall) && label(sp.bookCallHref) ? { label: sp.bookCall!, href: sp.bookCallHref! } : null
  const ctaHeading = fill(pl.ctaHeading, { platform: title })
  const familyLabel = optionLabel(OPTIONS.platformFamily, platform.family)
  const partOf = parent ? fill(pl.partOf, { parent: parent.title }) : undefined

  const ids = { uses: 'uses', doing: 'what-we-do', start: 'start', family: 'family', problems: 'problems', sectors: 'sectors', learn: 'learn', faqs: 'faqs', enquire: 'enquire' }
  const h = (key: keyof typeof ids) => `${ids[key]}-title`

  const startData = start
    ? {
        eyebrow: label(pl.startEyebrow),
        title: start.title!,
        body: start.body,
        cta: label(start.ctaLabel) ? { label: start.ctaLabel!, href: `#${ids.enquire}` } : null,
      }
    : null

  const sections: Section[] = []

  for (const planned of platformSequence(platform.slug, platform.family)) {
    const ink = wantsInk(planned)

    if (planned.kind === 'family') {
      const heading = fill(pl.familyHeading, { platform: title })
      if (!children.length || !heading) continue
      sections.push({
        key: 'family',
        render: (surface) => (
          <Band surface={surface} id={ids.family} headingId={h('family')}>
            <SectionHead heading={heading} id={h('family')} className="mb-12 lg:mb-16" />
            <FamilyMap
              parent={{ key: platform.id, href: path, icon: platform.icon, title, line: platform.outcome, family: familyLabel }}
              members={children.map((c) => ({ key: c.id, href: `/platforms/${c.slug}`, icon: c.icon, title: c.title, line: c.outcome }))}
              alsoCovers={platform.alsoCovers ?? []}
              labels={{ alsoCovers: label(pl.alsoCovers) }}
            />
          </Band>
        ),
      })
    }

    if (planned.kind === 'problems') {
      if (!problems.length || !label(pl.problemsHeading)) continue
      sections.push({
        key: 'problems',
        render: (surface) => (
          <Band surface={surface} id={ids.problems} headingId={h('problems')}>
            <SectionHead heading={pl.problemsHeading!} id={h('problems')} className="mb-10 lg:mb-14" />
            <ProblemList
              items={problems.map((p) => ({
                key: p.id,
                statement: p.statement,
                href: `#${ids.enquire}`,
                fix: title,
                icon: <LucideIcon icon={platform.icon} size={14} strokeWidth={2} />,
              }))}
            />
          </Band>
        ),
      })
    }

    if (planned.kind === 'uses') {
      if (!uses.length || !label(pl.usesHeading)) continue
      sections.push({
        key: 'uses',
        render: (surface) => (
          <Band surface={surface} id={ids.uses} headingId={h('uses')}>
            <SectionHead heading={pl.usesHeading!} id={h('uses')} className="mb-10 lg:mb-14" />
            {planned.as === 'answer' && <AnswerList items={uses.map((u, i) => ({ key: u.id ?? i, problem: u.problem, answer: u.line }))} />}
            {planned.as === 'grid' && <SignList variant="grid" items={uses.map((u, i) => ({ key: u.id ?? String(i), text: u.problem }))} />}
            {planned.as === 'pairs' && <RuledGrid variant="pairs" items={uses.map((u, i) => ({ key: u.id ?? String(i), title: u.problem, line: u.line }))} />}
            {learnInline && (
              <div className="mt-16 lg:mt-20">
                <p className="caps-micro muted mb-4">{learnHeading}</p>
                <RelatedList items={related} />
              </div>
            )}
          </Band>
        ),
      })
    }

    if (planned.kind === 'doing') {
      const heading = fill(pl.whatWeDoHeading, { platform: title })
      if (!doing.length || !heading) continue
      sections.push({
        key: 'doing',
        ink,
        render: (surface) => (
          <Band surface={surface} id={ids.doing} headingId={h('doing')}>
            <SectionHead heading={heading} id={h('doing')} className="mb-12 lg:mb-16" />
            {planned.as === 'commands' && (
              <CommandRows items={doing.map((d) => ({ key: d.key, verb: d.verb, line: d.line, href: `/services/${d.service.slug}`, target: d.service.title }))} />
            )}
            {planned.as === 'icons' && (
              <RuledGrid
                variant="icons"
                items={doing.map((d) => ({ key: d.key, title: d.verb, line: d.line, href: `/services/${d.service.slug}`, icon: <LucideIcon icon={d.service.icon} /> }))}
              />
            )}
            {planned.as === 'accordion' && (
              <AccordionWithMedia
                items={doing.map((d) => ({
                  title: d.line?.trim() || d.service.title,
                  body: (
                    <div className="grid gap-5 justify-items-start">
                      <Tag tone="outline">{d.verb}</Tag>
                      <ActionLink href={`/services/${d.service.slug}`}>{d.service.title}</ActionLink>
                    </div>
                  ),
                }))}
              />
            )}
          </Band>
        ),
      })
    }

    if (planned.kind === 'start') {
      if (!startData) continue
      if (planned.as === 'cta') {
        if (!startData.cta) continue
        sections.push({
          key: 'start',
          render: (surface) => (
            <CtaBandBlock
              block={{ blockType: 'ctaBand', id: ids.start, eyebrow: startData.eyebrow, heading: startData.title, body: startData.body, primaryCta: { label: startData.cta!.label, href: startData.cta!.href } }}
              surface={surface === 'ink' ? 'paper' : surface}
            />
          ),
        })
      } else {
        sections.push({
          key: 'start',
          ink,
          render: (surface) => (
            <Band surface={surface} id={ids.start}>
              <FirstStep
                variant={planned.as === 'band' ? 'band' : 'panel'}
                data={planned.as === 'band' ? { ...startData, track: { thenLabel: label(pl.startNext), steps: (hww.steps ?? []).map((s) => s.title).filter(Boolean) } } : startData}
                headingId={h('start')}
              />
            </Band>
          ),
        })
      }
    }

    if (planned.kind === 'sectors') {
      if (sectors.length < 2 || !label(pl.sectorsHeading)) continue
      sections.push({
        key: 'sectors',
        render: (surface) => (
          <Band surface={surface} id={ids.sectors} headingId={h('sectors')}>
            <IndexColumns
              variant="lists"
              groups={[
                {
                  key: 'sectors',
                  label: pl.sectorsHeading!,
                  headingId: h('sectors'),
                  items: sectors.map((i) => ({ key: i.id, href: `/industries/${i.slug}`, icon: i.icon, title: i.title })),
                },
              ]}
            />
          </Band>
        ),
      })
    }

    if (planned.kind === 'learn') {
      if (!learnBand) continue
      sections.push({
        key: 'learn',
        render: (surface) => (
          <Band surface={surface} id={ids.learn} headingId={h('learn')}>
            <SectionHead heading={learnHeading!} id={h('learn')} className="mb-10 lg:mb-14" />
            <RelatedList items={related} />
          </Band>
        ),
      })
    }

    if (planned.kind === 'faqs') {
      const heading = fill(pl.faqHeading, { platform: title })
      if (!faqs.length || !heading) continue
      sections.push({
        key: 'faqs',
        render: (surface) =>
          planned.as === 'split' ? (
            <Band surface={surface} id={ids.faqs} headingId={h('faqs')} className={stickySplitGrid}>
              <StickySplit heading={heading} headingId={h('faqs')}>
                <FaqList faqs={faqs} />
              </StickySplit>
            </Band>
          ) : (
            <Band surface={surface} id={ids.faqs} headingId={h('faqs')}>
              <SectionHead heading={heading} id={h('faqs')} className="mb-10 lg:mb-14" />
              <div className="max-w-[880px]">
                <FaqList faqs={faqs} />
              </div>
            </Band>
          ),
      })
    }

    if (planned.kind === 'enquire') {
      const form = copy.enquiryForm ? enquiryCopy(copy.enquiryForm) : null
      if (!ctaHeading && !form) continue
      const interest = copy.enquiryForm ? interestOptions(allServices, allPlatforms, copy.enquiryForm) : []
      sections.push({
        key: 'enquire',
        render: (surface) => (
          <EnquiryBand
            surface={surface}
            id={ids.enquire}
            heading={ctaHeading}
            body={pl.ctaBody}
            bookCall={bookCall}
            phone={facts.phoneMain}
            email={facts.emailEnquiries}
            form={form}
            options={interest}
            defaultInterest={`platform:${platform.slug}`}
          />
        ),
      })
    }
  }

  const surfaces = allocateSurfaces(sections)

  return (
    <>
      <PageHeader
        breadcrumb={<Breadcrumb section="/platforms" current={title} path={path} />}
        eyebrow={familyLabel}
        icon={platform.icon ? <LucideIcon icon={platform.icon} /> : undefined}
        title={title}
        lead={platform.outcome}
        actions={bookCall ? [bookCall] : []}
        aside={parent && partOf ? <FamilyChip text={partOf} href={`/platforms/${parent.slug}`} icon={parent.icon} /> : undefined}
      />
      {sections.map((s, i) => (
        <Fragment key={s.key}>{s.render(surfaces[i])}</Fragment>
      ))}
      {faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqStructuredData(faqs)) }} />}
    </>
  )
}
