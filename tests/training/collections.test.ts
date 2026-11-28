import assert from 'node:assert/strict'
import { after, before, describe, it } from 'node:test'

import type { Payload } from 'payload'

// Must be set before the config is imported. Never the dev database.
process.env.DATABASE_URI = 'postgres://bigtank@localhost:5432/techwise_training_test'
process.env.PAYLOAD_DB_PUSH = 'on'
process.env.SITE_MODE = 'staging'
process.env.PAYLOAD_SECRET = 'training-test-secret'

const run = Math.random().toString(36).slice(2, 8)
const PASSWORD = 'Test-passw0rd!'

let payload: Payload
let rest: (path: string, token?: string) => Promise<Response>
let courseId: number
let sessionId: number
const tokens: Record<string, string> = {}

const future = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString()

async function makeBooking(overrides: Record<string, unknown> = {}) {
  return payload.create({
    collection: 'bookings',
    data: {
      session: sessionId,
      buyer: { name: 'Ada Buyer', email: `ada-${run}@example.com`, invoiceRequested: false },
      attendees: [{ name: 'Ada', email: `ada-${run}@example.com` }],
      amount: 45000,
      status: 'paid',
      ...overrides,
    } as never,
  })
}

before(async () => {
  const { getPayload } = await import('payload')
  const { default: config } = await import('../../src/payload.config')
  const { REST_GET } = await import('@payloadcms/next/routes')
  payload = await getPayload({ config })
  const handler = REST_GET(config)
  rest = (path, token) => {
    const url = new URL(`http://localhost:3332/api${path}`)
    return handler(
      new Request(url, { headers: token ? { Authorization: `JWT ${token}` } : {} }),
      { params: Promise.resolve({ slug: url.pathname.replace(/^\/api\//, '').split('/') }) },
    )
  }

  for (const role of ['admin', 'editor', 'training-manager'] as const) {
    const email = `${role}-${run}@example.com`
    await payload.create({ collection: 'users', data: { email, password: PASSWORD, roles: [role] } })
    const { token } = await payload.login({ collection: 'users', data: { email, password: PASSWORD } })
    tokens[role] = token as string
  }

  const course = await payload.create({
    collection: 'courses',
    data: {
      title: `Test course ${run}`,
      topic: 'ai',
      level: 'beginner',
      format: 'live-online',
      durationLabel: '2-hour workshop',
      basePrice: 45000,
      summary: 'A test course.',
    } as never,
  })
  courseId = course.id
  const session = await payload.create({
    collection: 'sessions',
    data: {
      course: courseId,
      startsAt: future(30),
      endsAt: future(30.1),
      capacity: 5,
      joiningLink: 'https://example.com/join/secret',
    } as never,
  })
  sessionId = session.id
})

after(async () => {
  await Promise.race([payload.destroy(), new Promise((resolve) => setTimeout(resolve, 3000).unref())])
  // Payload leaves a handle open after destroy(); end the run if it has not exited on its own.
  setTimeout(() => process.exit(process.exitCode ?? 0), 1500).unref()
})

describe('course defaults', () => {
  it('fills "included" from the training perks', async () => {
    const course = await payload.findByID({ collection: 'courses', id: courseId })
    assert.equal(course.included?.length, 4)
    assert.equal(course.priceIsSample, true)
  })
})

describe('sessions', () => {
  it('computes the title from the course and UK date', async () => {
    const session = await payload.findByID({ collection: 'sessions', id: sessionId })
    assert.match(session.title ?? '', new RegExp(`^Test course ${run} — \\d{1,2} [A-Z][a-z]{2} \\d{4}$`))
  })

  it('stores a Europe/London timezone beside each date', async () => {
    const session = (await payload.findByID({ collection: 'sessions', id: sessionId })) as unknown as Record<string, unknown>
    assert.equal(session.startsAt_tz, 'Europe/London')
    assert.equal(session.endsAt_tz, 'Europe/London')
  })

  it('rejects an end time that is not after the start', async () => {
    await assert.rejects(
      payload.create({
        collection: 'sessions',
        data: { course: courseId, startsAt: future(10), endsAt: future(9), capacity: 3 } as never,
      }),
    )
  })

  it('reports virtual seatsTaken, seatsLeft and isPast from bookings', async () => {
    const paid = await makeBooking({
      attendees: [
        { name: 'A', email: `a-${run}@example.com` },
        { name: 'B', email: `b-${run}@example.com` },
      ],
    })
    assert.equal(paid.quantity, 2)
    const held = await makeBooking({ status: 'held', holdExpiresAt: future(1) })
    const lapsed = await makeBooking({ status: 'held', holdExpiresAt: new Date(Date.now() - 60_000).toISOString() })
    assert.ok(lapsed.id && held.id)
    const session = await payload.findByID({ collection: 'sessions', id: sessionId })
    assert.equal(session.seatsTaken, 3)
    assert.equal(session.seatsLeft, 2)
    assert.equal(session.isPast, false)
  })

  it("won't let capacity drop below the seats already taken", async () => {
    await assert.rejects(
      payload.update({ collection: 'sessions', id: sessionId, data: { capacity: 2 } }),
      (err: Error) => /Capacity can't be lower than the 3 seats already taken/.test(JSON.stringify(err) + err.message),
    )
    const ok = await payload.update({ collection: 'sessions', id: sessionId, data: { capacity: 3 } })
    assert.equal(ok.capacity, 3)
  })

  it('hides joiningLink from anonymous REST reads but not from training staff', async () => {
    const anon = await rest(`/sessions/${sessionId}`)
    assert.equal(anon.status, 200)
    const anonBody = (await anon.json()) as Record<string, unknown>
    assert.equal('joiningLink' in anonBody, false)
    const staff = await rest(`/sessions/${sessionId}`, tokens['training-manager'])
    const staffBody = (await staff.json()) as Record<string, unknown>
    assert.equal(staffBody.joiningLink, 'https://example.com/join/secret')
  })

  it('hides isTest sessions from anonymous reads in every mode, but not from staff', async () => {
    const test = await payload.create({
      collection: 'sessions',
      data: {
        course: courseId,
        startsAt: future(40),
        endsAt: future(40.1),
        capacity: 5,
        isTest: true,
        priceOverride: 100,
      } as never,
    })
    for (const mode of ['staging', 'live']) {
      process.env.SITE_MODE = mode
      const anon = await rest(`/sessions/${test.id}`)
      assert.equal(anon.status, 404, `anonymous byID in ${mode}`)
      const list = (await (await rest('/sessions?limit=100')).json()) as { docs: { id: number }[] }
      assert.equal(list.docs.some((d) => d.id === test.id), false, `anonymous list in ${mode}`)
      assert.equal(list.docs.some((d) => d.id === sessionId), true, `normal session still listed in ${mode}`)
      const staff = await rest(`/sessions/${test.id}`, tokens['training-manager'])
      assert.equal(staff.status, 200, `staff byID in ${mode}`)
    }
    process.env.SITE_MODE = 'staging'
  })
})

describe('bookings', () => {
  it('rejects disallowed status transitions and allows valid ones', async () => {
    const booking = await makeBooking({ status: 'held', holdExpiresAt: future(1) })
    await assert.rejects(payload.update({ collection: 'bookings', id: booking.id, data: { status: 'refunded' } }))
    const paid = await payload.update({ collection: 'bookings', id: booking.id, data: { status: 'paid' } })
    assert.equal(paid.status, 'paid')
    const partial = await payload.update({
      collection: 'bookings',
      id: booking.id,
      data: { status: 'partially-refunded' },
    })
    assert.equal(partial.status, 'partially-refunded')
    await assert.rejects(payload.update({ collection: 'bookings', id: booking.id, data: { status: 'paid' } }))
  })

  it('generates a unique 64-character cancel token that the API does not expose', async () => {
    const booking = await makeBooking()
    assert.equal('cancelToken' in booking, false)
    const withHidden = await payload.findByID({ collection: 'bookings', id: booking.id, showHiddenFields: true })
    assert.match(String(withHidden.cancelToken), /^[0-9a-f]{64}$/)
  })

  it('refuses REST creation, even for admins', async () => {
    await assert.rejects(
      payload.create({
        collection: 'bookings',
        overrideAccess: false,
        user: { collection: 'users', id: 1, roles: ['admin'] } as never,
        data: {
          session: sessionId,
          buyer: { name: 'x', email: 'x@example.com' },
          attendees: [{ name: 'x', email: 'x@example.com' }],
        } as never,
      }),
    )
  })

  it('returns 403 to an editor and 200 to a training manager on read', async () => {
    assert.equal((await rest('/bookings', tokens.editor)).status, 403)
    assert.equal((await rest('/bookings', tokens['training-manager'])).status, 200)
    assert.equal((await rest('/bookings')).status, 403)
  })
})

describe('bookings CSV export', () => {
  it('returns a header row and one row per booking for training staff', async () => {
    const other = await payload.create({
      collection: 'sessions',
      data: { course: courseId, startsAt: future(40), endsAt: future(40.1), capacity: 4 } as never,
    })
    await payload.create({
      collection: 'bookings',
      data: {
        session: other.id,
        buyer: { name: '=Danger, "Ltd"', email: `csv-${run}@example.com`, invoiceRequested: false },
        attendees: [{ name: 'Csv Person', email: `csvp-${run}@example.com` }],
        amount: 12345,
        status: 'paid',
      } as never,
    })
    const res = await rest(`/bookings/export?session=${other.id}`, tokens['training-manager'])
    assert.equal(res.status, 200)
    assert.match(res.headers.get('content-disposition') ?? '', /^attachment;/)
    assert.match(res.headers.get('content-type') ?? '', /^text\/csv/)
    const lines = (await res.text()).trim().split('\r\n')
    assert.equal(lines.length, 2)
    assert.equal(lines[0], '"Buyer","Buyer email","Company","Attendees","Quantity","Amount (GBP)","Status","Created"')
    assert.match(lines[1], /^"'=Danger, ""Ltd""","csv-/)
    assert.match(lines[1], /"Csv Person <csvp-/)
    assert.match(lines[1], /"1","123\.45","paid"/)
  })

  it('returns 403 to an editor and to anonymous callers', async () => {
    assert.equal((await rest(`/bookings/export?session=${sessionId}`, tokens.editor)).status, 403)
    assert.equal((await rest(`/bookings/export?session=${sessionId}`)).status, 403)
  })
})

describe('support tiers figures', () => {
  it('hide figures from anonymous readers in live mode while sample', async () => {
    const tier = await payload.create({
      collection: 'support-tiers',
      data: {
        name: `Tier ${run}`,
        hoursOfCover: '24/7',
        priceFrom: '£500',
        responseTargets: { p1: '1 hour' },
        isSample: true,
        _status: 'published', // drafts are hidden from anonymous live reads; this test is about figures
      },
    })
    process.env.SITE_MODE = 'live'
    try {
      const anon = await payload.findByID({ collection: 'support-tiers', id: tier.id, overrideAccess: false })
      assert.equal(anon.hoursOfCover, undefined)
      assert.equal(anon.priceFrom, undefined)
      assert.equal(anon.responseTargets, undefined)
      const staff = await payload.findByID({
        collection: 'support-tiers',
        id: tier.id,
        overrideAccess: false,
        user: { collection: 'users', id: 1, roles: ['editor'] } as never,
      })
      assert.equal(staff.hoursOfCover, '24/7')
      await payload.update({ collection: 'support-tiers', id: tier.id, data: { isSample: false } })
      const real = await payload.findByID({ collection: 'support-tiers', id: tier.id, overrideAccess: false })
      assert.equal(real.priceFrom, '£500')
    } finally {
      process.env.SITE_MODE = 'staging'
    }
  })
})
