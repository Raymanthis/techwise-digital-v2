import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { holdExpiry, isBookable, seatsTaken } from '../../src/lib/booking/seats'
import { canTransition } from '../../src/lib/booking/transitions'

const now = new Date('2027-03-01T12:00:00Z')
const hours = (n: number) => new Date(now.getTime() + n * 3_600_000).toISOString()

describe('seatsTaken', () => {
  it('counts paid and unexpired held bookings by quantity', () => {
    const bookings = [
      { status: 'paid', quantity: 2 },
      { status: 'held', quantity: 3, holdExpiresAt: hours(1) },
      { status: 'paid', quantity: 1 },
    ]
    assert.equal(seatsTaken(bookings, now), 6)
  })

  it('ignores expired holds, cancelled, expired and refunded bookings', () => {
    const bookings = [
      { status: 'held', quantity: 4, holdExpiresAt: hours(-1) },
      { status: 'held', quantity: 4 },
      { status: 'cancelled', quantity: 2 },
      { status: 'expired', quantity: 2 },
      { status: 'refunded', quantity: 2 },
    ]
    assert.equal(seatsTaken(bookings, now), 0)
  })

  it('counts a partially-refunded booking for the attendees not refunded', () => {
    const bookings = [
      { status: 'partially-refunded', quantity: 4, refunds: [{ attendeeIndex: 1 }, { attendeeIndex: 3 }] },
      // the same attendee refunded twice counts once
      { status: 'partially-refunded', quantity: 3, refunds: [{ attendeeIndex: 0 }, { attendeeIndex: 0 }] },
      { status: 'partially-refunded', quantity: 2 },
    ]
    assert.equal(seatsTaken(bookings, now), 2 + 2 + 2)
  })

  it('counts a fully refunded booking as zero', () => {
    assert.equal(
      seatsTaken([{ status: 'refunded', quantity: 3, refunds: [{ attendeeIndex: 0 }] }], now),
      0,
    )
  })
})

describe('canTransition', () => {
  const allowed: [string, string][] = [
    ['held', 'paid'],
    ['held', 'cancelled'],
    ['held', 'expired'],
    ['paid', 'refunded'],
    ['paid', 'partially-refunded'],
    ['partially-refunded', 'refunded'],
  ]
  for (const [from, to] of allowed) {
    it(`allows ${from} to ${to}`, () => assert.equal(canTransition(from, to), true))
  }

  const rejected: [string, string][] = [
    ['held', 'refunded'],
    ['held', 'partially-refunded'],
    ['paid', 'held'],
    ['paid', 'cancelled'],
    ['paid', 'expired'],
    ['partially-refunded', 'paid'],
    ['cancelled', 'paid'],
    ['expired', 'paid'],
    ['refunded', 'paid'],
    ['refunded', 'partially-refunded'],
    ['paid', 'paid'],
    ['nonsense', 'paid'],
  ]
  for (const [from, to] of rejected) {
    it(`rejects ${from} to ${to}`, () => assert.equal(canTransition(from, to), false))
  }
})

describe('holdExpiry', () => {
  it('adds ten minutes to a Stripe Unix expiry by default', () => {
    const unix = Math.floor(now.getTime() / 1000)
    assert.equal(holdExpiry(unix).getTime(), now.getTime() + 10 * 60_000)
  })
  it('accepts a Date and a custom grace', () => {
    assert.equal(holdExpiry(now, 5).getTime(), now.getTime() + 5 * 60_000)
  })
})

describe('isBookable', () => {
  const base = { startsAt: hours(72), status: 'scheduled', capacity: 10, seatsTaken: 2, isSample: false, isTest: false }
  const course = { priceIsSample: false }
  const live = { siteMode: 'live' as const, now, cutoffHours: 24 }
  const staging = { siteMode: 'staging' as const, now, cutoffHours: 24 }

  it('is true for a normal future session', () => assert.equal(isBookable(base, course, live), true))
  it('is false when past', () =>
    assert.equal(isBookable({ ...base, startsAt: hours(-2) }, course, staging), false))
  it('is false when cancelled', () =>
    assert.equal(isBookable({ ...base, status: 'cancelled' }, course, staging), false))
  it('is false when full', () => assert.equal(isBookable({ ...base, seatsTaken: 10 }, course, staging), false))
  it('uses seatsLeft when supplied', () =>
    assert.equal(isBookable({ ...base, seatsLeft: 0 }, course, staging), false))
  it('is false inside the cut-off and true just outside it', () => {
    assert.equal(isBookable({ ...base, startsAt: hours(23) }, course, live), false)
    assert.equal(isBookable({ ...base, startsAt: hours(25) }, course, live), true)
  })
  it('is false for a sample session in live, true in staging', () => {
    assert.equal(isBookable({ ...base, isSample: true }, course, live), false)
    assert.equal(isBookable({ ...base, isSample: true }, course, staging), true)
  })
  it('lets an isTest session with a price override through in live, ignoring isSample and priceIsSample', () =>
    assert.equal(
      isBookable({ ...base, isSample: true, isTest: true, priceOverride: 100 }, { priceIsSample: true }, live),
      true,
    ))
  it('is false for an isTest session with no price override in live', () => {
    assert.equal(isBookable({ ...base, isTest: true }, course, live), false)
    assert.equal(isBookable({ ...base, isTest: true, priceOverride: null }, course, live), false)
  })
  it('does not require a price override for an isTest session in staging', () =>
    assert.equal(isBookable({ ...base, isTest: true }, course, staging), true))
  it('is false for a sample course price in live, true in staging', () => {
    assert.equal(isBookable(base, { priceIsSample: true }, live), false)
    assert.equal(isBookable(base, { priceIsSample: true }, staging), true)
  })
})
