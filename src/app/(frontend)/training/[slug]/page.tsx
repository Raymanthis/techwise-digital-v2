import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Fragment, type ReactNode } from 'react'

import { allocateSurfaces, Band } from '@/components/page/Band'
import { absoluteUrl, Breadcrumb, jsonLd } from '@/components/page/Breadcrumb'
import { PageHeader } from '@/components/page/PageHeader'
import { CourseCard } from '@/components/patterns/Cards'
import { EnquiryBand } from '@/components/patterns/EnquiryBand'
import { FaqList, faqStructuredData } from '@/components/patterns/FaqList'
import { SectionHead } from '@/components/patterns/SectionHead'
import { SignList } from '@/components/patterns/SignList'
import { StickySplit, stickySplitGrid } from '@/components/patterns/StickySplit'
import { getCourseBySlug, listCourses, listUpcomingSessions, trainerOf, trainingWords } from '@/lib/booking/data'
import { getSeoDefaults } from '@/lib/cms'
import { mediaSrc } from '@/lib/cms/media'
import { isStaging } from '@/lib/site-mode'
import { fill, label } from '@/lib/view/copy'
import { enquiryCopy, interestOptions } from '@/lib/view/enquiry'
import { dayMonthYear, poundsFromPence } from '@/lib/view/format'
import { toImage } from '@/lib/view/image'
import { optionLabel, OPTIONS } from '@/lib/view/options'
import { siteCopy, siteFacts, sitePlatforms, siteServices } from '@/lib/view/site'
import type { Course, Faq } from '@/payload-types'

import { courseCardData } from '../_components/courseCard'
import { SessionPicker } from '../_components/SessionPicker'

type Params = { slug: string }

const docs = <T extends { id: number }>(values: (number | T)[] | null | undefined): T[] => (values ?? []).filter((v): v is T => typeof v === 'object' && v !== null)
const publicOnLive = <T extends { _status?: 'draft' | 'published' | null }>(items: T[]): T[] => (isStaging() ? items : items.filter((d) => (d._status ?? 'published') === 'published'))
const texts = (list: { text?: string | null; id?: string | null }[] | null | undefined) => (list ?? []).filter((t) => t.text?.trim()).map((t, i) => ({ key: t.id ?? String(i), text: t.text! }))

export async function generateStaticParams(): Promise<Params[]> {
  return (await listCourses()).map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const [course, seo] = await Promise.all([getCourseBySlug(slug), getSeoDefaults()])
  if (!course) return {}
  const description = course.seo?.description || course.summary || seo.defaultDescription || undefined
  const image = mediaSrc(course.seo?.image, 'hero') ?? mediaSrc(course.image, 'hero') ?? mediaSrc(seo.shareCard?.image, 'hero')
  return {
    title: course.seo?.title ? { absolute: course.seo.title } : course.title,
    ...(description ? { description } : {}),
    alternates: { canonical: `/training/${course.slug}` },
    ...(image ? { openGraph: { images: [{ url: image }] } } : {}),
  }
}

type Section = { key: string; ink?: boolean; render: (surface: 'paper' | 'white' | 'ink') => ReactNode }

/** The course page (PRD §6.6): everything a buyer asks, then the dates to book. Every word from the course, its sessions or the training words. */
export default async function CoursePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const course = await getCourseBySlug(slug)
  if (!course) notFound()

  const [copy, facts, words, sessions, allServices, allPlatforms] = await Promise.all([siteCopy(), siteFacts(), trainingWords(), listUpcomingSessions(course.id), siteServices(), sitePlatforms()])
  const w = words.course
  const l = copy.labels ?? {}
  const path = `/training/${course.slug}`
  const next = sessions[0]
  const priceShown = isStaging() || !course.priceIsSample
  const price = priceShown ? poundsFromPence(course.basePrice) : undefined
  const level = optionLabel(OPTIONS.courseLevel, course.level)
  const format = optionLabel(OPTIONS.courseFormat, course.format)
  const topic = optionLabel(OPTIONS.courseTopic, course.topic)
  const trainer = trainerOf(course)
  const faqs = publicOnLive(docs<Faq>(course.faqs))
  const related = publicOnLive(docs<Course>(course.related))
  const relatedCourses = related.length ? related : (await listCourses()).filter((c) => c.id !== course.id)
  const upcomingAll = relatedCourses.length ? await listUpcomingSessions() : []

  const ids = { dates: 'dates', outcomes: 'outcomes', who: 'who-for', outline: 'outline', included: 'included', trainer: 'trainer', faqs: 'faqs', related: 'related', enquire: 'enquire' }
  const h = (key: keyof typeof ids) => `${ids[key]}-title`
  const sections: Section[] = []

  if (w.datesHeading) {
    sections.push({
      key: 'dates',
      render: (surface) => (
        <Band surface={surface} id={ids.dates} headingId={h('dates')} className={stickySplitGrid}>
          <StickySplit
            heading={w.datesHeading!}
            headingId={h('dates')}
            note={
              <>
                {w.datesIntro && <p className="muted">{w.datesIntro}</p>}
                {w.terms && w.termsLabel && (
                  <p className="mt-4 text-[14px] muted">
                    {w.terms.split('{terms}')[0]}
                    <Link href="/training-terms" className="prose-link">
                      {w.termsLabel}
                    </Link>
                    {w.terms.split('{terms}')[1]}
                  </p>
                )}
              </>
            }
          >
            {sessions.length ? (
              <SessionPicker rows={sessions} words={w} labels={l} formatLabel={format} />
            ) : (
              <div className="grid gap-4">
                {w.noDates && <p className="text-[17px] max-w-[52ch]">{w.noDates}</p>}
                {label(l.registerInterest) && label(l.registerInterestHref) && (
                  <p>
                    <Link href={l.registerInterestHref!} className="btn btn--outline btn--sm">
                      {l.registerInterest}
                    </Link>
                  </p>
                )}
              </div>
            )}
          </StickySplit>
        </Band>
      ),
    })
  }

  const outcomes = texts(course.outcomes)
  if (outcomes.length && w.outcomesHeading) {
    sections.push({
      key: 'outcomes',
      render: (surface) => (
        <Band surface={surface} id={ids.outcomes} headingId={h('outcomes')} className={stickySplitGrid}>
          <StickySplit heading={w.outcomesHeading!} headingId={h('outcomes')}>
            <SignList items={outcomes} />
          </StickySplit>
        </Band>
      ),
    })
  }

  const who = texts(course.whoFor)
  if (who.length && w.whoForHeading) {
    sections.push({
      key: 'who',
      render: (surface) => (
        <Band surface={surface} id={ids.who} headingId={h('who')} className={stickySplitGrid}>
          <StickySplit heading={w.whoForHeading!} headingId={h('who')}>
            <SignList items={who} />
          </StickySplit>
        </Band>
      ),
    })
  }

  const outline = (course.outline ?? []).filter((o) => o.label?.trim())
  const prereq = texts(course.prerequisites)
  if (outline.length && w.outlineHeading) {
    sections.push({
      key: 'outline',
      render: (surface) => (
        <Band surface={surface} id={ids.outline} headingId={h('outline')}>
          <SectionHead heading={w.outlineHeading!} id={h('outline')} className="mb-12 lg:mb-16" />
          <ol className="grid gap-x-10 border-t hairline md:grid-cols-2">
            {outline.map((o, i) => (
              <li key={o.id ?? i} className="py-6 border-b hairline">
                <h3 className="text-h4">{o.label}</h3>
                {(o.items ?? []).length > 0 && (
                  <ul className="mt-3 grid gap-1.5 text-[15px] muted list-disc pl-5">
                    {(o.items ?? []).map((it, j) => (
                      <li key={it.id ?? j}>{it.text}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
          {prereq.length > 0 && w.prerequisitesHeading && (
            <div className="mt-12">
              <h3 className="text-h4 mb-4">{w.prerequisitesHeading}</h3>
              <SignList items={prereq} />
            </div>
          )}
        </Band>
      ),
    })
  }

  const included = texts(course.included)
  if (included.length && w.includedHeading) {
    sections.push({
      key: 'included',
      ink: true,
      render: (surface) => (
        <Band surface={surface} id={ids.included} headingId={h('included')}>
          <SectionHead heading={w.includedHeading!} id={h('included')} className="mb-12" />
          <ul className={`grid gap-px sm:grid-cols-2 ${included.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {included.map((t) => (
              <li key={t.key} className="py-5 border-t hairline text-[17px] font-medium pr-6">
                {t.text}
              </li>
            ))}
          </ul>
        </Band>
      ),
    })
  }

  const trainerBio = trainer ? trainer.trainerBio || trainer.bio : null
  if (trainer && w.trainerHeading) {
    const photo = toImage(trainer.photo, 'card')
    sections.push({
      key: 'trainer',
      render: (surface) => (
        <Band surface={surface} id={ids.trainer} headingId={h('trainer')} className={stickySplitGrid}>
          <StickySplit heading={w.trainerHeading!} headingId={h('trainer')}>
            <div className="grid gap-6 sm:grid-cols-[160px_1fr] items-start">
              {photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo.src} alt={photo.alt} width={160} height={200} className="w-[160px] aspect-[4/5] object-cover" loading="lazy" />
              )}
              <div>
                <p className="text-h4">{trainer.name}</p>
                <p className="muted mt-1">{trainer.role}</p>
                {trainerBio && <p className="mt-4 max-w-[60ch]">{trainerBio}</p>}
              </div>
            </div>
          </StickySplit>
        </Band>
      ),
    })
  }

  if (faqs.length && w.faqHeading) {
    sections.push({
      key: 'faqs',
      render: (surface) => (
        <Band surface={surface} id={ids.faqs} headingId={h('faqs')} className={stickySplitGrid}>
          <StickySplit heading={w.faqHeading!} headingId={h('faqs')}>
            <FaqList faqs={faqs} />
          </StickySplit>
        </Band>
      ),
    })
  }

  const cards = relatedCourses.map((c) => courseCardData(c, upcomingAll.filter((s) => s.course.id === c.id), l, words.directory))
  if (cards.length && w.relatedHeading) {
    sections.push({
      key: 'related',
      render: (surface) => (
        <Band surface={surface} id={ids.related} headingId={h('related')}>
          <SectionHead heading={w.relatedHeading!} id={h('related')} className="mb-12 lg:mb-16" />
          <div className={`grid gap-4 ${cards.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {cards.map((c) => (
              <CourseCard key={c.href} course={c} labels={{ nextDate: label(l.nextDate), duration: label(l.duration) }} />
            ))}
          </div>
        </Band>
      ),
    })
  }

  const form = copy.enquiryForm ? enquiryCopy(copy.enquiryForm) : null
  const ctaHeading = fill(w.ctaHeading, { course: course.title })
  if (ctaHeading || form) {
    const interest = copy.enquiryForm ? interestOptions(allServices, allPlatforms, copy.enquiryForm) : []
    const sp = copy.servicePage ?? {}
    sections.push({
      key: 'enquire',
      render: (surface) => (
        <EnquiryBand
          surface={surface}
          id={ids.enquire}
          heading={ctaHeading}
          body={w.ctaBody}
          bookCall={label(sp.bookCall) && label(sp.bookCallHref) ? { label: sp.bookCall!, href: sp.bookCallHref! } : null}
          phone={facts.phoneMain}
          email={facts.emailTraining ?? facts.emailEnquiries}
          form={form}
          options={interest}
          defaultInterest="training"
        />
      ),
    })
  }

  const surfaces = allocateSurfaces(sections)
  const facts2 = [
    level && w.level ? { k: w.level, v: level } : null,
    format && w.format ? { k: w.format, v: format } : null,
    course.durationLabel && w.duration ? { k: w.duration, v: course.durationLabel } : null,
    next && w.nextDate ? { k: w.nextDate, v: dayMonthYear(next.startsAt) } : null,
  ].filter((x): x is { k: string; v: string } => x !== null)

  const aside = (
    <div className="grid gap-5">
      {price && w.price && (
        <p className="leading-none">
          <span className="caps-micro text-on-dark-muted block mb-2">{w.price}</span>
          <span className="font-display text-h2 tabular-nums">{price}</span>
          {w.priceNote && <span className="block mt-2 text-[13px] text-on-dark-muted">{w.priceNote}</span>}
        </p>
      )}
      {facts2.length > 0 && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[14px]">
          {facts2.map((f) => (
            <Fragment key={f.k}>
              <dt className="text-on-dark-muted">{f.k}</dt>
              <dd className="font-medium">{f.v}</dd>
            </Fragment>
          ))}
        </dl>
      )}
    </div>
  )

  const site = absoluteUrl('/')
  const courseLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.summary,
    ...(facts.registeredName ? { provider: { '@type': 'Organization', name: facts.registeredName, ...(site ? { sameAs: site } : {}) } } : {}),
    ...(sessions.length
      ? {
          hasCourseInstance: sessions.map((s) => ({
            '@type': 'CourseInstance',
            courseMode: course.format === 'live-online' ? 'online' : 'onsite',
            startDate: new Date(s.startsAt).toISOString(),
            endDate: new Date(s.endsAt).toISOString(),
            ...(priceShown ? { offers: { '@type': 'Offer', price: (s.pence / 100).toFixed(2), priceCurrency: 'GBP', availability: s.full ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock' } } : {}),
          })),
        }
      : {}),
  }

  return (
    <>
      <PageHeader
        breadcrumb={<Breadcrumb section="/training" current={course.title} path={path} />}
        eyebrow={topic}
        title={course.title}
        lead={course.summary}
        actions={w.enrol ? [{ label: w.enrol, href: `#${ids.dates}` }] : []}
        aside={aside}
      />
      {sections.map((s, i) => (
        <Fragment key={s.key}>{s.render(surfaces[i])}</Fragment>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(courseLd) }} />
      {faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqStructuredData(faqs)) }} />}
    </>
  )
}
