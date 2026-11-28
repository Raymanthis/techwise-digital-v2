import { CourseCard, type CourseCardData } from '@/components/patterns/Cards'
import { SectionHead } from '@/components/patterns/SectionHead'
import { getNextSessions, type SessionCard } from '@/lib/cms'
import { isStaging } from '@/lib/site-mode'
import { dayMonthYear, isoDate, poundsFromPence } from '@/lib/view/format'
import { OPTIONS, optionLabel } from '@/lib/view/options'
import { siteMegaMenus } from '@/lib/view/site'
import type { UpcomingSessionsBlock as UpcomingSessionsData } from '@/payload-types'

function toCard(s: SessionCard): CourseCardData {
  const { course } = s
  const href = `/training/${course.slug}`
  const full = s.seatsLeft <= 0
  const pence = s.priceOverride ?? course.basePrice
  // A sample price is never shown on the live site.
  const showPrice = typeof pence === 'number' && (isStaging() || !course.priceIsSample)
  const topic = optionLabel(OPTIONS.courseTopic, course.topic)
  const level = optionLabel(OPTIONS.courseLevel, course.level)
  return {
    title: course.title,
    href,
    ...(topic ? { topic } : {}),
    ...(level ? { level: { value: course.level, label: level } } : {}),
    date: { label: dayMonthYear(s.startsAt), iso: isoDate(s.startsAt) },
    ...(course.durationLabel ? { duration: course.durationLabel } : {}),
    seats: { capacity: s.capacity, taken: Math.max(0, s.capacity - s.seatsLeft) },
    ...(showPrice ? { price: poundsFromPence(pence), priceNote: '+ VAT' } : {}),
    cta: full ? { label: 'Join the waitlist', href: `${href}#dates`, variant: 'outline' } : { label: 'Enrol now', href: `${href}#dates`, variant: 'primary' },
  }
}

/**
 * Upcoming training (white): the next sessions as the style guide's course cards, dates in UK time, prices
 * from pence with VAT noted. No sessions → no section.
 */
export async function UpcomingSessionsBlock({ block }: { block: UpcomingSessionsData }) {
  const [sessions, megas] = await Promise.all([getNextSessions(block.limit ?? 3), siteMegaMenus()])
  if (!sessions.length) return null
  const hub = megas.find((m) => m.kind === 'training')
  const headingId = block.id ? `sessions-${block.id}` : undefined
  return (
    <section className="surface-white" aria-labelledby={block.heading ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {block.heading && (
          <SectionHead heading={block.heading} id={headingId} action={hub ? { label: hub.hubLabel, href: hub.hubHref } : null} className="mb-12 lg:mb-16" />
        )}
        <div className={`grid gap-4 ${sessions.length >= 3 ? 'md:grid-cols-3' : sessions.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2'}`}>
          {sessions.map((s) => (
            <CourseCard key={s.id} course={toCard(s)} labels={{ nextDate: 'Next date', duration: 'Duration' }} />
          ))}
        </div>
      </div>
    </section>
  )
}
