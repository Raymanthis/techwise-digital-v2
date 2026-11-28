import assert from 'node:assert/strict'
import { afterEach, describe, it } from 'node:test'

import { FACT_RULES, isVisibleSample, publicRead } from '../../src/access/visibility'

const original = process.env.SITE_MODE

afterEach(() => {
  if (original === undefined) delete process.env.SITE_MODE
  else process.env.SITE_MODE = original
})

// Access functions only read req.user, so a minimal args object is enough.
const run = (access: ReturnType<typeof publicRead>, user: unknown) =>
  access({ req: { user } } as unknown as Parameters<typeof access>[0])

describe('publicRead', () => {
  it('hiddenUntilReal: anonymous in live gets the isSample constraint', () => {
    process.env.SITE_MODE = 'live'
    assert.deepEqual(run(publicRead('hiddenUntilReal'), null), { isSample: { equals: false } })
  })

  it('hiddenUntilReal: anonymous in staging gets true', () => {
    process.env.SITE_MODE = 'staging'
    assert.equal(run(publicRead('hiddenUntilReal'), null), true)
  })

  it('hiddenUntilReal: signed-in editor in live gets true', () => {
    process.env.SITE_MODE = 'live'
    assert.equal(run(publicRead('hiddenUntilReal'), { id: 1, roles: ['editor'] }), true)
  })

  it('default: anonymous gets true in live', () => {
    process.env.SITE_MODE = 'live'
    assert.equal(run(publicRead('default'), null), true)
  })
})

describe('publicRead with drafts', () => {
  const editor = { id: 1, roles: ['editor'] }
  const published = { _status: { equals: 'published' } }
  const real = { isSample: { equals: false } }

  it('default + drafts: anonymous in live only gets published', () => {
    process.env.SITE_MODE = 'live'
    assert.deepEqual(run(publicRead('default', { drafts: true }), null), published)
  })

  it('hiddenUntilReal + drafts: anonymous in live gets published and real', () => {
    process.env.SITE_MODE = 'live'
    assert.deepEqual(run(publicRead('hiddenUntilReal', { drafts: true }), null), { and: [published, real] })
  })

  it('drafts: anonymous in staging gets true', () => {
    process.env.SITE_MODE = 'staging'
    assert.equal(run(publicRead('default', { drafts: true }), null), true)
    assert.equal(run(publicRead('hiddenUntilReal', { drafts: true }), null), true)
  })

  it('drafts: staff in live gets true', () => {
    process.env.SITE_MODE = 'live'
    assert.equal(run(publicRead('default', { drafts: true }), editor), true)
    assert.equal(run(publicRead('hiddenUntilReal', { drafts: true }), editor), true)
  })

  it('drafts false: unchanged behaviour', () => {
    process.env.SITE_MODE = 'live'
    assert.equal(run(publicRead('default', { drafts: false }), null), true)
    assert.deepEqual(run(publicRead('hiddenUntilReal', { drafts: false }), null), real)
  })
})

describe('isVisibleSample', () => {
  const kinds = ['hiddenUntilReal', 'figuresHidden', 'notBookable', 'default'] as const

  it('live: sample records are hidden only for hiddenUntilReal', () => {
    process.env.SITE_MODE = 'live'
    for (const kind of kinds) {
      assert.equal(isVisibleSample({ isSample: true }, kind), kind !== 'hiddenUntilReal', kind)
      assert.equal(isVisibleSample({ isSample: false }, kind), true, kind)
    }
  })

  it('staging: everything is visible', () => {
    process.env.SITE_MODE = 'staging'
    for (const kind of kinds) assert.equal(isVisibleSample({ isSample: true }, kind), true, kind)
  })
})

describe('FACT_RULES', () => {
  const expected: Record<string, string[]> = {
    mustBeReal: [
      'registeredName', 'companyNumber', 'registeredOffice', 'phoneMain', 'phoneTraining',
      'emailEnquiries', 'emailTraining', 'emailCareers', 'emailPrivacy', 'legalLine',
    ],
    hiddenUntilReal: [
      'partnerStatus', 'partnerDesignations', 'reviews', 'socials', 'teamSizeRange', 'officeHours', 'milestones',
    ],
    default: ['tradingAddress', 'geo', 'foundedYear', 'tagline', 'workingLine'],
  }

  for (const [rule, keys] of Object.entries(expected)) {
    it(`${rule} keys are present`, () => {
      for (const key of keys) assert.equal(FACT_RULES[key], rule, key)
    })
  }
})
