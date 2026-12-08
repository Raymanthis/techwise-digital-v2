import { ButtonLink } from '@/components/ui/Button'
import { Seats } from '@/components/ui/Tag'
import type { SessionRow } from '@/lib/booking/data'
import { fill, label } from '@/lib/view/copy'
import { poundsFromPence } from '@/lib/view/format'
import { isStaging } from '@/lib/site-mode'
import type { Words } from '@/lib/booking/data'

const ZONE = 'Europe/London'
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/** Day, month, year, weekday and "HH:MM" in UK time. */
export function ukDate(value: string | Date) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short' }).formatToParts(new Date(value))
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const weekday = DAYS.find((d) => get('weekday').startsWith(d)) ?? get('weekday')
  return { day: Number(get('day')), month: MONTHS[Number(get('month')) - 1], year: get('year'), weekday, time: `${get('hour')}:${get('minute')}` }
}

/** "09:00–17:00", or "1 Mar – 5 Mar · 09:00–17:00" for a multi-day course. */
export function timeRange(start: string, end: string): string {
  const a = ukDate(start)
  const b = ukDate(end)
  const sameDay = a.day === b.day && a.month === b.month && a.year === b.year
  return sameDay ? `${a.weekday} · ${a.time}–${b.time}` : `${a.weekday} ${a.day} ${a.month} – ${b.weekday} ${b.day} ${b.month} · ${a.time}–${b.time}`
}

export const showPrice = (row: SessionRow) => isStaging() || !row.course.priceIsSample

/**
 * The session picker (design direction §2): one row per upcoming date — date block, weekday and time in UK time, the
 * format, price, seat meter and status, then "Book this date". A full date offers the waitlist; one that can't be
 * booked yet offers "Register interest". Past dates never reach this list.
 */
export function SessionPicker({ rows, words, labels, formatLabel }: { rows: SessionRow[]; words: Words; labels: { seatsLeft?: string | null; seatsFull?: string | null; waitlist?: string | null; registerInterest?: string | null; registerInterestHref?: string | null }; formatLabel?: string }) {
  return (
    <ul className="border-t hairline">
      {rows.map((s) => {
        const d = ukDate(s.startsAt)
        const seatsText = s.full ? label(labels.seatsFull) : fill(labels.seatsLeft, { left: s.seatsLeft, capacity: s.capacity })
        const status = s.full ? words.statusFull : s.bookable ? words.statusOpen : words.statusClosed
        const price = showPrice(s) ? poundsFromPence(s.pence) : null
        let cta: { label: string; href: string; variant: 'primary' | 'outline' } | null = null
        if (s.bookable && words.bookDate) cta = { label: words.bookDate, href: `/training/booking?session=${s.id}`, variant: 'primary' }
        else if (s.full && label(labels.waitlist) && label(labels.registerInterestHref)) cta = { label: labels.waitlist!, href: labels.registerInterestHref!, variant: 'outline' }
        else if (label(labels.registerInterest) && label(labels.registerInterestHref)) cta = { label: labels.registerInterest!, href: labels.registerInterestHref!, variant: 'outline' }
        return (
          <li key={s.id} className={`grid grid-cols-[72px_1fr] sm:grid-cols-[72px_1fr_auto] gap-x-5 gap-y-4 items-center py-5 border-b hairline ${s.full ? 'opacity-70' : ''}`}>
            <div className="text-center border hairline py-2 bg-white text-ink">
              <p className="font-display text-[30px] leading-none tabular-nums">{d.day}</p>
              <p className="caps-micro muted mt-1">
                {d.month} {d.year.slice(2)}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-medium">
                <time dateTime={new Date(s.startsAt).toISOString()}>{timeRange(s.startsAt, s.endsAt)}</time>
                {words.ukTime && <span className="muted"> {words.ukTime}</span>}
              </p>
              <p className="mt-1 text-[14px] muted">{[formatLabel, price && words.priceNote ? `${price} ${words.priceNote}` : price, status].filter(Boolean).join(' · ')}</p>
              <div className="mt-2">
                <Seats capacity={s.capacity} booked={Math.max(0, s.capacity - s.seatsLeft)} text={seatsText} />
              </div>
            </div>
            {cta && (
              <div className="col-span-2 sm:col-span-1">
                <ButtonLink href={cta.href} size="sm" variant={cta.variant}>
                  {cta.label}
                </ButtonLink>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
