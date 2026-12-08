'use server'

import { createHash } from 'node:crypto'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

import { getCms } from '../cms/client'
import { bookingRef, startCheckout } from './checkout'
import { getSessionRow } from './data'
import { parseBooking, type BookingErrorCode } from './schema'

export type BookingState = {
  status: 'idle' | 'error'
  errors?: Partial<Record<string, BookingErrorCode>>
  formError?: 'rate' | 'server' | 'closed' | 'seats'
  seatsLeft?: number
}

const MIN_FILL_MS = 3000
const HOUR_MS = 60 * 60 * 1000
const MAX_PER_HOUR = 5

/** Recent attempts per hashed address, in this server process. Bookings are rare; this only stops a flood. */
const attempts = new Map<string, number[]>()
/** One booking at a time per session in this process, so two buyers can't both take the last seat. */
const locks = new Map<number, Promise<unknown>>()

function limited(ipHash: string, now: number): boolean {
  const recent = (attempts.get(ipHash) ?? []).filter((t) => now - t < HOUR_MS)
  recent.push(now)
  attempts.set(ipHash, recent)
  return recent.length > MAX_PER_HOUR
}

async function withLock<T>(key: number, run: () => Promise<T>): Promise<T> {
  const before = locks.get(key) ?? Promise.resolve()
  const next = before.then(run, run)
  locks.set(key, next.catch(() => undefined))
  return next
}

const field = (form: FormData, key: string): string => {
  const value = form.get(key)
  return typeof value === 'string' ? value : ''
}

/**
 * The booking form's server action: spam guards (honeypot, fill time, a per-address limit), validation, then — under
 * a per-session lock — a fresh seat check and a `held` booking. Payment goes through `startCheckout()`; while Stripe
 * is not set up that returns null and the buyer lands on the confirmation page with the place held.
 */
export async function submitBooking(_prev: BookingState, form: FormData): Promise<BookingState> {
  const now = Date.now()
  const startedAt = Number(field(form, 'startedAt'))
  const bot = field(form, 'website') !== '' || !Number.isFinite(startedAt) || startedAt <= 0 || now - startedAt < MIN_FILL_MS
  if (bot) return { status: 'error', formError: 'server' }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip')?.trim() || 'unknown'
  const ipHash = createHash('sha256').update(`${process.env.PAYLOAD_SECRET ?? ''}:${ip}`).digest('hex')
  if (limited(ipHash, now)) return { status: 'error', formError: 'rate' }

  const parsed = parseBooking(form)
  if (!parsed.ok) return { status: 'error', errors: parsed.errors }
  const data = parsed.data

  let target: string
  try {
    const payload = await getCms()
    const outcome = await withLock(data.session, async () => {
      const session = await getSessionRow(data.session)
      if (!session || !session.bookable) return { error: 'closed' as const }
      if (data.attendees.length > session.seatsLeft) return { error: 'seats' as const, seatsLeft: session.seatsLeft }
      const booking = await payload.create({
        collection: 'bookings',
        overrideAccess: true,
        data: {
          session: session.id,
          buyer: {
            name: data.name,
            email: data.email,
            phone: data.phone,
            ...(data.company ? { company: data.company } : {}),
            ...(data.vatNumber ? { vatNumber: data.vatNumber } : {}),
            invoiceRequested: data.invoice,
          },
          attendees: data.attendees,
          quantity: data.attendees.length,
          amount: session.pence * data.attendees.length,
          currency: 'gbp',
          termsAcceptedAt: new Date(now).toISOString(),
          status: 'held',
          // Without online payment the seat stays held until staff mark the booking paid or cancel it.
          holdExpiresAt: new Date(session.startsAt).toISOString(),
        },
      })
      return { booking, session }
    })
    if ('error' in outcome) return { status: 'error', formError: outcome.error, ...('seatsLeft' in outcome ? { seatsLeft: outcome.seatsLeft } : {}) }

    const { booking, session } = outcome
    const proto = h.get('x-forwarded-proto') ?? 'http'
    const host = h.get('x-forwarded-host') ?? h.get('host') ?? ''
    const checkout = await startCheckout({
      bookingId: booking.id,
      sessionId: session.id,
      courseSlug: session.course.slug,
      courseTitle: session.course.title,
      unitPence: session.pence,
      quantity: data.attendees.length,
      buyerEmail: data.email,
      origin: `${proto}://${host}`,
    })
    target = checkout?.url ?? `/training/booking/confirmed?booking=${booking.id}&ref=${bookingRef(booking.id)}`
  } catch (error) {
    console.error('Booking could not be held', error)
    return { status: 'error', formError: 'server' }
  }
  redirect(target)
}
