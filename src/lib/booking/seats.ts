import type { SiteMode } from '../site-mode'

type DateLike = string | number | Date | null | undefined

const toMs = (value: DateLike): number | null => {
  if (value === null || value === undefined) return null
  const ms = value instanceof Date ? value.getTime() : new Date(value).getTime()
  return Number.isNaN(ms) ? null : ms
}

export type SeatBooking = {
  quantity?: number | null
  status?: string | null
  holdExpiresAt?: DateLike
  refunds?: readonly { attendeeIndex?: number | null }[] | null
}

/**
 * Seats in use: every `paid` booking, `held` bookings whose hold has not yet expired, and
 * `partially-refunded` bookings for the attendees not refunded (quantity minus the number of
 * distinct refunded attendeeIndex values). `refunded` bookings count 0.
 */
export function seatsTaken(bookings: readonly SeatBooking[], now: Date = new Date()): number {
  const nowMs = now.getTime()
  let total = 0
  for (const booking of bookings) {
    const quantity = typeof booking.quantity === 'number' ? booking.quantity : 0
    if (booking.status === 'paid') {
      total += quantity
    } else if (booking.status === 'partially-refunded') {
      const refunded = new Set(
        (booking.refunds ?? [])
          .map((r) => r.attendeeIndex)
          .filter((i): i is number => typeof i === 'number'),
      )
      total += Math.max(0, quantity - refunded.size)
    } else if (booking.status === 'held') {
      const expires = toMs(booking.holdExpiresAt)
      if (expires !== null && expires > nowMs) total += quantity
    }
  }
  return total
}

/**
 * When a held booking stops counting against capacity: Stripe's Checkout expiry plus a grace period.
 * A number is a Stripe `expires_at` (Unix seconds); a Date or ISO string is used as given.
 */
export function holdExpiry(stripeExpiresAt: Date | string | number, graceMinutes = 10): Date {
  const base =
    typeof stripeExpiresAt === 'number' ? stripeExpiresAt * 1000 : new Date(stripeExpiresAt).getTime()
  return new Date(base + graceMinutes * 60_000)
}

export type BookableSession = {
  startsAt: DateLike
  status?: string | null
  capacity: number
  seatsTaken?: number | null
  seatsLeft?: number | null
  isSample?: boolean | null
  isTest?: boolean | null
  priceOverride?: number | null
}

export type BookableCourse = { priceIsSample?: boolean | null }

export type BookableOptions = {
  siteMode: SiteMode
  now?: Date
  /** Hours before the start at which booking closes. Defaults to 24. */
  cutoffHours?: number
}

/**
 * False when the session has started, is cancelled, is full, is inside the booking cut-off,
 * is a sample session in live mode, or sits on a course with a sample price in live mode.
 * An `isTest` session ignores both sample flags in live, but is bookable only with a `priceOverride`.
 */
export function isBookable(
  session: BookableSession,
  course: BookableCourse,
  { siteMode, now = new Date(), cutoffHours = 24 }: BookableOptions,
): boolean {
  const startMs = toMs(session.startsAt)
  if (startMs === null) return false
  const nowMs = now.getTime()

  if (startMs <= nowMs) return false
  if (session.status === 'cancelled') return false

  const left =
    typeof session.seatsLeft === 'number'
      ? session.seatsLeft
      : session.capacity - (session.seatsTaken ?? 0)
  if (left <= 0) return false

  if (startMs - nowMs < cutoffHours * 3_600_000) return false

  if (siteMode === 'live') {
    if (session.isTest) {
      // A test session ignores sample flags but must carry its own price.
      if (typeof session.priceOverride !== 'number') return false
    } else {
      if (session.isSample) return false
      if (course.priceIsSample) return false
    }
  }
  return true
}
