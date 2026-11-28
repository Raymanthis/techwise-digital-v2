import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import type { Field, FieldHook } from 'payload'

import { validateSeoDescription } from '../../src/fields/seo'
import { slugField, slugify, validateSlug } from '../../src/fields/slug'

type Validate = (value: unknown, options: unknown) => unknown

describe('slug field', () => {
  it('slugify lowercases, replaces & with and, and collapses punctuation', () => {
    assert.equal(slugify('Mobile & Web Apps!'), 'mobile-and-web-apps')
    assert.equal(slugify('  Power  Platform  '), 'power-platform')
  })

  it('generates from the source field when empty', async () => {
    const field = slugField('title') as Extract<Field, { type: 'text' }>
    const hook = field.hooks!.beforeValidate![0] as FieldHook
    const out = await hook({
      value: '',
      data: { title: 'AI & Automation' },
      siblingData: { title: 'AI & Automation' },
    } as unknown as Parameters<FieldHook>[0])
    assert.equal(out, 'ai-and-automation')
  })

  it('keeps an existing slug', async () => {
    const field = slugField('title') as Extract<Field, { type: 'text' }>
    const hook = field.hooks!.beforeValidate![0] as FieldHook
    const out = await hook({
      value: 'custom',
      data: { title: 'Other' },
      siblingData: { title: 'Other' },
    } as unknown as Parameters<FieldHook>[0])
    assert.equal(out, 'custom')
  })

  it('rejects numeric suffixes', () => {
    const v = validateSlug as unknown as Validate
    assert.notEqual(v('power-platform-2', {}), true)
    assert.equal(v('power-platform', {}), true)
  })
})

describe('seo description', () => {
  const v = validateSeoDescription as unknown as Validate
  it('accepts empty, 150 and 160 characters', () => {
    assert.equal(v('', {}), true)
    assert.equal(v('a'.repeat(150), {}), true)
    assert.equal(v('a'.repeat(160), {}), true)
  })
  it('rejects 149 and 161 characters', () => {
    assert.notEqual(v('a'.repeat(149), {}), true)
    assert.notEqual(v('a'.repeat(161), {}), true)
  })
})
