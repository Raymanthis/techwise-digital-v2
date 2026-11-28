import { CourseCard, type CourseCardData } from '@/components/patterns/Cards'
import { SectionHead } from '@/components/patterns/SectionHead'
import { getNextSessions, type SessionCard } from '@/lib/cms'
import { isStaging } from '@/lib/site-mode'
import { dayMonthYear, isoDate, poundsFromPence } from '@/lib/view/format'
import { OPTIONS, optionLabel } from '@/lib/view/options'
import { fill, label } from '@/lib/view/copy'
import { siteCopy, siteMegaMenus } from '@/lib/view/site'
import type { SiteCopy, UpcomingSessionsBlock as UpcomingSessionsData } from '@/payload-types'

import { sectionHeading } from './shared'

type Labels = NonNullable<SiteCopy['labels']>

/**
 * One session as a course card. Three button states (PRD §9): bookable → "Enrol now"; full → "Join the waitlist";
 * otherwise (a sample session or sample price on the live site, booking closed, inside the cut-off) → "Register
 * interest" with a short note, because the session is shown but cannot be booked.
 */
function toCard(s: SessionCard, l: Labels): CourseCardData {
  const { course } = s
  const href = `/training/${course.slug}`
  const full = s.seatsLeft <= 0
  const pence = s.priceOverride ?? course.basePrice
  // A sample price is never shown on the live site.
  const showPrice = typeof pence === 'number' && (isStaging() || !course.priceIsSample)
  const topic = optionLabel(OPTIONS.courseTopic, course.topic)
  const level = optionLabel(OPTIONS.courseLevel, course.level)
  const seatsText = full ? label(l.seatsFull) : fill(l.seatsLeft, { left: s.seatsLeft, capacity: s.capacity })

  let cta: CourseCardData['cta'] | null = null
  let note: string | undefined
  if (s.bookable && label(l.enrol)) cta = { label: l.enrol!, href: `${href}#dates`, variant: 'primary' }
  else if (full && label(l.waitlist)) cta = { label: l.waitlist!, href: `${href}#dates`, variant: 'outline' }
  else if (!s.bookable && !full && label(l.registerInterest) && label(l.registerInterestHref)) {
    cta = { label: l.registerInterest!, href: l.registerInterestHref!, variant: 'outline' }
    note = label(l.registerInterestNote)
  }

  return {
    title: course.title,
    href,
    ...(topic ? { topic } : {}),
    ...(level ? { level: { value: course.level, label: level } } : {}),
    date: { label: dayMonthYear(s.startsAt), iso: isoDate(s.startsAt) },
    ...(course.durationLabel ? { duration: course.durationLabel } : {}),
    seats: { capacity: s.capacity, taken: Math.max(0, s.capacity - s.seatsLeft), ...(seatsText ? { text: seatsText } : {}) },
    ...(showPrice ? { price: poundsFromPence(pence), ...(label(l.vat) ? { priceNote: l.vat! } : {}) } : {}),
    ...(cta ? { cta } : {}),
    ...(note ? { note } : {}),
  }
}

/**
 * Upcoming training (white): the next sessions as the style guide's course cards, dates in UK time, prices
 * from pence with VAT noted. No sessions → no section.
 */
export async function UpcomingSessionsBlock({ block }: { block: UpcomingSessionsData }) {
  const [sessions, megas, copy] = await Promise.all([getNextSessions(block.limit ?? 3), siteMegaMenus(), siteCopy()])
  const l = copy.labels ?? {}
  if (!sessions.length) return null
  const hub = megas.find((m) => m.kind === 'training')
  const head = sectionHeading(block)
  const headingId = block.id ? `sessions-${block.id}` : undefined
  return (
    <section className="surface-white" aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && (
          <SectionHead {...head} id={headingId} action={hub ? { label: hub.hubLabel, href: hub.hubHref } : null} className="mb-12 lg:mb-16" />
        )}
        <div className={`grid gap-4 ${sessions.length >= 3 ? 'md:grid-cols-3' : sessions.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2'}`}>
          {sessions.map((s) => (
            <CourseCard key={s.id} course={toCard(s, l)} labels={{ nextDate: label(l.nextDate), duration: label(l.duration) }} />
          ))}
        </div>
      </div>
    </section>
  )
}
