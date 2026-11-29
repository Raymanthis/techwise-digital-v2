import assert from 'node:assert/strict'
import { after, before, beforeEach, describe, it } from 'node:test'

import { closeCms } from '../cms/helpers'

type Payload = Awaited<ReturnType<(typeof import('../../src/lib/cms/client'))['getCms']>>
type Core = typeof import('../../src/lib/forms/core')

let payload: Payload
let handleEnquiry: Core['handleEnquiry']
let serviceSlug = ''

const NOW = new Date('2026-11-29T12:00:00Z')
const base = {
  name: 'Ada Lovelace',
  company: 'Analytical Ltd',
  email: 'ada@example.co.uk',
  phone: '020 7946 0000',
  interest: '',
  message: 'We need help with our network.',
  consent: 'on',
  website: '',
  startedAt: String(NOW.getTime() - 10_000),
  pageUrl: '/services/managed-it',
}
const form = (over: Record<string, string> = {}) => {
  const f = new FormData()
  for (const [k, v] of Object.entries({ ...base, ...over })) f.set(k, v)
  return f
}
const ctx = (ip: string | null = '203.0.113.7') => ({ ip, now: NOW, payload, secret: 'test-secret' })
const wipe = () => payload.delete({ collection: 'form-submissions', where: { id: { exists: true } }, overrideAccess: true })
const stored = async () => (await payload.find({ collection: 'form-submissions', overrideAccess: true, limit: 50 })).docs

before(async () => {
  await import('../cms/helpers')
  const { getCms } = await import('../../src/lib/cms/client')
  payload = await getCms()
  ;({ handleEnquiry } = await import('../../src/lib/forms/core'))
  const services = await payload.find({ collection: 'services', overrideAccess: true, limit: 1 })
  serviceSlug = services.docs[0]?.slug ?? ''
  assert.ok(serviceSlug, 'the test database needs a seeded service (run pnpm seed:cmstest)')
})
beforeEach(async () => {
  await wipe()
})
after(async () => {
  await wipe()
  await closeCms()
})

describe('handleEnquiry', () => {
  it('stores a valid enquiry with ipHash and consent', async () => {
    const state = await handleEnquiry(form({ interest: `service:${serviceSlug}` }), ctx())
    assert.deepEqual(state, { status: 'ok' })
    const docs = await stored()
    assert.equal(docs.length, 1)
    const doc = docs[0]
    assert.equal(doc.type, 'enquiry')
    assert.equal(doc.email, 'ada@example.co.uk')
    assert.equal(doc.interest, `service:${serviceSlug}`)
    assert.equal(doc.pageUrl, '/services/managed-it')
    assert.equal(doc.consent?.privacy, true)
    assert.match(doc.ipHash ?? '', /^[0-9a-f]{64}$/)
    assert.ok(!JSON.stringify(doc).includes('203.0.113.7'))
  })

  it('a filled honeypot says ok and stores nothing', async () => {
    assert.deepEqual(await handleEnquiry(form({ website: 'http://spam.example' }), ctx()), { status: 'ok' })
    assert.equal((await stored()).length, 0)
  })

  it('a form sent in under 3 seconds says ok and stores nothing', async () => {
    const quick = form({ startedAt: String(NOW.getTime() - 2000) })
    assert.deepEqual(await handleEnquiry(quick, ctx()), { status: 'ok' })
    assert.equal((await stored()).length, 0)
  })

  it('a form with no start time says ok and stores nothing', async () => {
    for (const startedAt of ['', '0', 'soon']) {
      assert.deepEqual(await handleEnquiry(form({ startedAt }), ctx()), { status: 'ok' })
    }
    assert.equal((await stored()).length, 0)
  })

  it('returns field errors and stores nothing', async () => {
    const state = await handleEnquiry(form({ email: 'nope', consent: '' }), ctx())
    assert.equal(state.status, 'error')
    assert.deepEqual(state.errors, { email: 'email', consent: 'consent' })
    assert.equal((await stored()).length, 0)
  })

  it('missing consent gives the consent code', async () => {
    const f = form()
    f.delete('consent')
    const state = await handleEnquiry(f, ctx())
    assert.equal(state.errors?.consent, 'consent')
  })

  it('refuses the 6th enquiry from one address within an hour', async () => {
    for (let i = 0; i < 5; i++) assert.deepEqual(await handleEnquiry(form(), ctx()), { status: 'ok' })
    assert.equal((await stored()).length, 5)
    assert.deepEqual(await handleEnquiry(form(), ctx()), { status: 'error', formError: 'rate' })
    assert.equal((await stored()).length, 5)
    // another address is unaffected
    assert.deepEqual(await handleEnquiry(form(), ctx('198.51.100.9')), { status: 'ok' })
  })

  it('an unknown service or platform slug is invalid', async () => {
    const a = await handleEnquiry(form({ interest: 'service:no-such-service' }), ctx())
    assert.deepEqual(a.errors, { interest: 'invalid' })
    const b = await handleEnquiry(form({ interest: 'platform:no-such-platform' }), ctx())
    assert.deepEqual(b.errors, { interest: 'invalid' })
    assert.equal((await stored()).length, 0)
  })

  it('drops a pageUrl that is not a site path', async () => {
    await handleEnquiry(form({ pageUrl: 'https://evil.example/' }), ctx())
    assert.equal((await stored())[0].pageUrl ?? null, null)
  })
})
