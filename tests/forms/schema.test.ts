import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { parseEnquiry } from '../../src/lib/forms/schema'

const valid = {
  name: 'Ada Lovelace',
  company: 'Analytical Ltd',
  email: 'ada@example.co.uk',
  phone: '+44 (0)20 7946-0000',
  interest: 'service:managed-it',
  message: 'We need help with our network.',
  consent: 'on',
}
const form = (over: Record<string, string | undefined> = {}) => {
  const f = new FormData()
  for (const [k, v] of Object.entries({ ...valid, ...over })) if (v !== undefined) f.set(k, v)
  return f
}
const errorsOf = (over: Record<string, string | undefined>) => {
  const r = parseEnquiry(form(over))
  assert.equal(r.ok, false)
  return r.ok ? {} : r.errors
}

describe('enquiry schema', () => {
  it('accepts a complete valid enquiry and trims strings', () => {
    const r = parseEnquiry(form({ name: '  Ada  ', message: '  A long enough message.  ' }))
    assert.equal(r.ok, true)
    if (r.ok) {
      assert.equal(r.data.name, 'Ada')
      assert.equal(r.data.message, 'A long enough message.')
    }
  })

  it('accepts only the required fields', () => {
    const r = parseEnquiry(form({ company: undefined, phone: undefined, interest: undefined }))
    assert.equal(r.ok, true)
  })

  it('name: required and at most 120', () => {
    assert.equal(errorsOf({ name: '   ' }).name, 'required')
    assert.equal(errorsOf({ name: 'a'.repeat(121) }).name, 'tooLong')
    assert.equal(parseEnquiry(form({ name: 'a'.repeat(120) })).ok, true)
  })

  it('company: at most 120', () => {
    assert.equal(errorsOf({ company: 'a'.repeat(121) }).company, 'tooLong')
  })

  it('email: required, valid, at most 200', () => {
    assert.equal(errorsOf({ email: '' }).email, 'required')
    assert.equal(errorsOf({ email: 'not-an-email' }).email, 'email')
    assert.equal(errorsOf({ email: 'a@b' }).email, 'email')
    assert.equal(errorsOf({ email: `${'a'.repeat(196)}@b.co` }).email, 'tooLong')
  })

  it('phone: at most 40, digits, spaces and + ( ) - only', () => {
    assert.equal(errorsOf({ phone: '07700 abc' }).phone, 'invalid')
    assert.equal(errorsOf({ phone: '1'.repeat(41) }).phone, 'tooLong')
    assert.equal(parseEnquiry(form({ phone: '' })).ok, true)
  })

  it('interest: optional, service:/platform: slug, training or other', () => {
    for (const ok of ['service:managed-it', 'platform:microsoft-365', 'training', 'other', '']) {
      assert.equal(parseEnquiry(form({ interest: ok })).ok, true, ok)
    }
    for (const bad of ['service:', 'Service:x', 'service:Bad Slug', 'training:x', 'something']) {
      assert.equal(errorsOf({ interest: bad }).interest, 'invalid', bad)
    }
  })

  it('message: required, 10 to 4000 characters', () => {
    assert.equal(errorsOf({ message: '' }).message, 'required')
    assert.equal(errorsOf({ message: 'too short' }).message, 'tooShort')
    assert.equal(errorsOf({ message: 'x'.repeat(4001) }).message, 'tooLong')
    assert.equal(parseEnquiry(form({ message: 'x'.repeat(10) })).ok, true)
    assert.equal(parseEnquiry(form({ message: 'x'.repeat(4000) })).ok, true)
  })

  it('consent: must be "on"', () => {
    assert.equal(errorsOf({ consent: undefined }).consent, 'consent')
    assert.equal(errorsOf({ consent: 'yes' }).consent, 'consent')
  })

  it('reports every failing field at once', () => {
    const errors = errorsOf({ name: '', email: 'x', message: '', consent: undefined })
    assert.deepEqual(errors, { name: 'required', email: 'email', message: 'required', consent: 'consent' })
  })
})
