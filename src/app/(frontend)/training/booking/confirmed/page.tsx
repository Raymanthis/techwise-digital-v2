import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment } from 'react'

import { RenderBlocks } from '@/blocks/render'
import { checkBookingRef } from '@/lib/booking/checkout'
import { trainingWords } from '@/lib/booking/data'
import { getCms } from '@/lib/cms/client'
import { optionLabel, OPTIONS } from '@/lib/view/options'
import { sitePage } from '@/lib/view/site'
import type { Course, Session } from '@/payload-types'

import { pageMetadata } from '../../_components/pageMetadata'
import { timeRange, ukDate } from '../../_components/SessionPicker'

const PATH = '/training/booking/confirmed'

export const generateMetadata = (): Promise<Metadata> => pageMetadata(PATH, { robots: { index: false } })

const icsStamp = (value: string) => new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
const icsText = (s: string) => s.replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\n/g, '\\n')

/**
 * Booking confirmed (PRD §6.6 step 5). The words are the Pages doc's (its opener says the place is held and payment
 * details follow by email — never that payment was taken). With a signed booking link it also shows the course,
 * date, time, format and attendees, and an add-to-calendar file.
 */
export default async function BookingConfirmedPage({ searchParams }: { searchParams: Promise<{ booking?: string; ref?: string }> }) {
  const [{ booking: rawId, ref }, page, words] = await Promise.all([searchParams, sitePage(PATH), trainingWords()])
  if (!page?.layout?.length) notFound()
  const w = words.booking
  const [opener, ...rest] = page.layout

  const id = Number(rawId)
  let summary: { k: string; v: string }[] = []
  let ics: string | null = null
  if (Number.isInteger(id) && id > 0 && checkBookingRef(id, ref)) {
    const payload = await getCms()
    const booking = await payload.findByID({ collection: 'bookings', id, depth: 2, overrideAccess: true }).catch(() => null)
    const session = booking && typeof booking.session === 'object' ? (booking.session as Session) : null
    const course = session && typeof session.course === 'object' ? (session.course as Course) : null
    if (booking && session && course) {
      const d = ukDate(session.startsAt)
      const format = optionLabel(OPTIONS.courseFormat, course.format)
      summary = [
        w.courseLabel ? { k: w.courseLabel, v: course.title } : null,
        w.dateLabel ? { k: w.dateLabel, v: `${d.weekday} ${d.day} ${d.month} ${d.year}` } : null,
        w.timeLabel ? { k: w.timeLabel, v: `${timeRange(session.startsAt, session.endsAt)}${w.ukTime ? ` ${w.ukTime}` : ''}` } : null,
        w.formatLabel && format ? { k: w.formatLabel, v: format } : null,
        w.attendeesLabel ? { k: w.attendeesLabel, v: (booking.attendees ?? []).map((a) => a.name).join(', ') } : null,
      ].filter((x): x is { k: string; v: string } => x !== null)
      ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//TechWise Digital//Training//EN',
        'BEGIN:VEVENT',
        `UID:booking-${booking.id}-session-${session.id}`,
        `DTSTAMP:${icsStamp(new Date().toISOString())}`,
        `DTSTART:${icsStamp(session.startsAt)}`,
        `DTEND:${icsStamp(session.endsAt)}`,
        `SUMMARY:${icsText(course.title)}`,
        'END:VEVENT',
        'END:VCALENDAR',
      ].join('\r\n')
    }
  }

  return (
    <>
      <RenderBlocks blocks={opener.blockType === 'hero' ? [opener] : []} page={{ title: page.title, path: PATH }} rhythm="auto" />
      {summary.length > 0 && (
        <section className="surface-white" aria-labelledby={w.summaryHeading ? 'booking-summary' : undefined}>
          <div className="wrap section" data-reveal>
            {w.summaryHeading && (
              <h2 id="booking-summary" className="text-h3 mb-8">
                {w.summaryHeading}
              </h2>
            )}
            <dl className="grid grid-cols-[auto_1fr] gap-x-10 gap-y-4 text-[17px] max-w-[760px] border-t hairline pt-6">
              {summary.map((f) => (
                <Fragment key={f.k}>
                  <dt className="muted">{f.k}</dt>
                  <dd className="font-medium">{f.v}</dd>
                </Fragment>
              ))}
            </dl>
            {ics && w.addToCalendar && (
              <p className="mt-8">
                <a href={`data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`} download="training-session.ics" className="btn btn--outline btn--sm">
                  {w.addToCalendar}
                </a>
              </p>
            )}
          </div>
        </section>
      )}
      <RenderBlocks blocks={opener.blockType === 'hero' ? rest : page.layout} page={{ title: page.title, path: PATH }} rhythm="auto" />
    </>
  )
}
