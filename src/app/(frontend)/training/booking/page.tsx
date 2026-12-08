import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Fragment } from 'react'

import { Breadcrumb } from '@/components/page/Breadcrumb'
import { PageHeader } from '@/components/page/PageHeader'
import { BookingForm } from '@/components/forms/BookingForm'
import { getSessionRow, trainingWords } from '@/lib/booking/data'
import { optionLabel, OPTIONS } from '@/lib/view/options'
import { poundsFromPence } from '@/lib/view/format'
import { sitePage } from '@/lib/view/site'

import { pageMetadata } from '../_components/pageMetadata'
import { showPrice, timeRange, ukDate } from '../_components/SessionPicker'

const PATH = '/training/booking'

export const generateMetadata = (): Promise<Metadata> => pageMetadata(PATH, { robots: { index: false } })

/**
 * Booking (PRD §6.6 steps 1 to 3): the chosen session, then the attendee form. A missing, past, full or closed
 * session shows the "no longer available" line and a way back instead of the form.
 */
export default async function BookingPage({ searchParams }: { searchParams: Promise<{ session?: string }> }) {
  const [{ session: id }, page, words] = await Promise.all([searchParams, sitePage(PATH), trainingWords()])
  if (!page) notFound()
  const w = words.booking
  const session = await getSessionRow(id)
  const title = w.heading ?? page.title
  const d = session ? ukDate(session.startsAt) : null
  const price = session && showPrice(session) ? poundsFromPence(session.pence) : undefined
  const format = session ? optionLabel(OPTIONS.courseFormat, session.course.format) : undefined
  const summary = session
    ? [
        w.courseLabel ? { k: w.courseLabel, v: session.course.title } : null,
        w.dateLabel && d ? { k: w.dateLabel, v: `${d.weekday} ${d.day} ${d.month} ${d.year}` } : null,
        w.timeLabel ? { k: w.timeLabel, v: timeRange(session.startsAt, session.endsAt) } : null,
        w.formatLabel && format ? { k: w.formatLabel, v: format } : null,
      ].filter((x): x is { k: string; v: string } => x !== null)
    : []

  return (
    <>
      <PageHeader breadcrumb={<Breadcrumb section="/training" current={title} path={PATH} />} title={title} lead={session?.bookable ? w.lead : undefined} />
      <section className="surface-paper" aria-labelledby="booking-title">
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-x-10" data-reveal>
          {session?.bookable ? (
            <>
              <aside className="lg:col-span-4 lg:order-2">
                <div className="bg-white p-6 lg:sticky lg:top-28">
                  {w.summaryHeading && (
                    <h2 id="booking-title" className="text-h4 mb-5">
                      {w.summaryHeading}
                    </h2>
                  )}
                  <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-[15px]">
                    {summary.map((f) => (
                      <Fragment key={f.k}>
                        <dt className="muted">{f.k}</dt>
                        <dd className="font-medium">{f.v}</dd>
                      </Fragment>
                    ))}
                  </dl>
                  {price && <p className="mt-6 pt-5 border-t hairline font-display text-h3 tabular-nums">{price}</p>}
                </div>
              </aside>
              <div className="lg:col-span-8 lg:order-1">
                <BookingForm sessionId={session.id} seatsLeft={session.seatsLeft} unitPrice={price} copy={w} termsHref="/training-terms" />
              </div>
            </>
          ) : (
            <div className="lg:col-span-8 grid gap-6">
              {w.noSession && (
                <h2 id="booking-title" className="text-h3 max-w-[40ch]">
                  {w.noSession}
                </h2>
              )}
              {session && w.noSessionLink ? (
                <p>
                  <Link href={`/training/${session.course.slug}#dates`} className="btn btn--primary">
                    {session.course.title}
                  </Link>
                </p>
              ) : (
                w.noSessionLink && (
                  <p>
                    <Link href="/training" className="btn btn--primary">
                      {w.noSessionLink}
                    </Link>
                  </p>
                )
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
