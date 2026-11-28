export const BOOKING_STATUSES = [
  'held',
  'paid',
  'cancelled',
  'expired',
  'refunded',
  'partially-refunded',
] as const

export type BookingStatus = (typeof BOOKING_STATUSES)[number]

const ALLOWED: Record<BookingStatus, readonly BookingStatus[]> = {
  held: ['paid', 'cancelled', 'expired'],
  paid: ['refunded', 'partially-refunded'],
  'partially-refunded': ['refunded'],
  cancelled: [],
  expired: [],
  refunded: [],
}

/** True when a booking may move from `from` to `to`. Staying in the same status is not a transition. */
export function canTransition(from: string, to: string): boolean {
  const next = ALLOWED[from as BookingStatus]
  return Boolean(next) && next.includes(to as BookingStatus)
}
