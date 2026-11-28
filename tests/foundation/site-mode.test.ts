import assert from 'node:assert/strict'
import { afterEach, describe, it } from 'node:test'

import { isStaging, siteMode } from '../../src/lib/site-mode'

const original = process.env.SITE_MODE

afterEach(() => {
  if (original === undefined) delete process.env.SITE_MODE
  else process.env.SITE_MODE = original
})

describe('siteMode', () => {
  it('defaults to live when unset', () => {
    delete process.env.SITE_MODE
    assert.equal(siteMode(), 'live')
    assert.equal(isStaging(), false)
  })

  it('trims and lowercases', () => {
    process.env.SITE_MODE = ' Staging '
    assert.equal(siteMode(), 'staging')
    assert.equal(isStaging(), true)
  })

  it('throws on unknown values', () => {
    process.env.SITE_MODE = 'prod'
    assert.throws(() => siteMode(), /SITE_MODE must be "staging" or "live"/)
  })
})
