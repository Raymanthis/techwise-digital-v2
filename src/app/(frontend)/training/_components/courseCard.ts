import type { CourseCardData } from '@/components/patterns/Cards'
import type { SessionRow, Words } from '@/lib/booking/data'
import { isStaging } from '@/lib/site-mode'
import { fill, label } from '@/lib/view/copy'
import { dayMonthYear, isoDate, poundsFromPence } from '@/lib/view/format'
import { optionLabel, OPTIONS } from '@/lib/view/options'
import type { Course, SiteCopy } from '@/payload-types'

type Labels = NonNullable<SiteCopy['labels']>

/** A course as a directory card: tags, title, next date, duration, seats left on that date, price and one button. */
export function courseCardData(course: Course, sessions: SessionRow[], l: Labels, w: Words): CourseCardData {
  const href = `/training/${course.slug}`
  const next = sessions[0]
  const topic = optionLabel(OPTIONS.courseTopic, course.topic)
  const level = optionLabel(OPTIONS.courseLevel, course.level)
  const showPrice = isStaging() || !course.priceIsSample
  const pence = next?.pence ?? course.basePrice
  const seatsText = next ? (next.full ? label(l.seatsFull) : fill(l.seatsLeft, { left: next.seatsLeft, capacity: next.capacity })) : undefined
  const ctaLabel = next?.bookable ? label(l.enrol) : w.viewCourse
  return {
    title: course.title,
    href,
    ...(topic ? { topic } : {}),
    ...(level ? { level: { value: course.level, label: level } } : {}),
    ...(next ? { date: { label: dayMonthYear(next.startsAt), iso: isoDate(next.startsAt) } } : {}),
    ...(course.durationLabel ? { duration: course.durationLabel } : {}),
    ...(next ? { seats: { capacity: next.capacity, taken: Math.max(0, next.capacity - next.seatsLeft), ...(seatsText ? { text: seatsText } : {}) } } : {}),
    ...(showPrice ? { price: poundsFromPence(pence), ...(label(l.vat) ? { priceNote: l.vat! } : {}) } : {}),
    ...(ctaLabel ? { cta: { label: ctaLabel, href: next?.bookable ? `${href}#dates` : href, variant: next?.bookable ? ('primary' as const) : ('outline' as const) } } : {}),
    ...(!next && w.noDates ? { note: w.noDates } : {}),
  }
}
