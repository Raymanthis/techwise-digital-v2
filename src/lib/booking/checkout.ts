import 'server-only'

import { createHmac, timingSafeEqual } from 'node:crypto'

/** What the payment step needs to know about a held booking. */
export type CheckoutInput = {
  bookingId: number
  sessionId: number
  courseSlug: string
  courseTitle: string
  unitPence: number
  quantity: number
  buyerEmail: string
  /** Absolute site origin, for Stripe's return addresses. */
  origin: string
}

/** Where to send the buyer to pay, and when Stripe's checkout expires (Unix seconds). */
export type CheckoutStart = { url: string; expiresAt: number; checkoutId: string }

/**
 * The payment step. Stripe is not wired up yet (no keys, no `stripe` package), so this returns null and the booking
 * stays held: the buyer goes to the confirmation page, which says the place is held and payment details follow by
 * email. When Stripe is added, create the Checkout Session here (success → /training/booking/confirmed, cancel → the
 * course page), store `checkoutId` on the booking and set its hold from `expiresAt` with `holdExpiry()`.
 */
export async function startCheckout(input: CheckoutInput): Promise<CheckoutStart | null> {
  if (!process.env.STRIPE_SECRET_KEY) return null
  void input
  // Keys are set but the integration is not built: never pretend to take a payment.
  return null
}

/** A short signature, so a confirmation link shows only the booking it was made for. */
export function bookingRef(id: number): string {
  return createHmac('sha256', process.env.PAYLOAD_SECRET ?? '').update(`booking:${id}`).digest('base64url').slice(0, 24)
}

export function checkBookingRef(id: number, ref: string | null | undefined): boolean {
  if (!ref) return false
  const a = Buffer.from(bookingRef(id))
  const b = Buffer.from(ref)
  return a.length === b.length && timingSafeEqual(a, b)
}
