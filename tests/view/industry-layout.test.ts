import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { GROUP_DEFAULTS, INDUSTRY_SEQUENCES, industrySequence, presentSections, type IndustrySectionCode } from '../../src/lib/view/industry-layout'

const SLUGS = [
  'finance-banking',
  'insurance',
  'legal-professional',
  'leisure-hospitality',
  'retail',
  'manufacturing',
  'energy-utilities',
  'public-sector-government',
  'healthcare',
  'education',
]
const codes = (slug: string) => industrySequence(slug).map((s) => s.code)

describe('industry sequences', () => {
  it('has a sequence for every industry', () => {
    for (const slug of SLUGS) assert.ok(INDUSTRY_SEQUENCES[slug], slug)
    assert.equal(Object.keys(INDUSTRY_SEQUENCES).length, SLUGS.length)
  })

  it('always carries scenarios, challenges, services and platforms, FAQs and the enquiry, ending FAQs then enquiry', () => {
    for (const slug of [...SLUGS, 'new-sector']) {
      const c = codes(slug)
      for (const need of ['challenges', 'scenarios', 'fit', 'faqs', 'enquire'] as const) assert.ok(c.includes(need), `${slug} lacks ${need}`)
      assert.deepEqual(c.slice(-2), ['faqs', 'enquire'], slug)
      assert.equal(new Set(c).size, c.length, `${slug} repeats a section`)
    }
  })

  it('every industry has the example scenarios as its signature, with the right variant surface', () => {
    for (const slug of SLUGS) {
      const x = industrySequence(slug).find((s) => s.code === 'scenarios')
      assert.ok(x && (x.variant === 'ledger' ? x.ink === true : !x.ink), slug)
    }
  })

  it('openings (first two sections) differ from page to page', () => {
    const openings = SLUGS.map((s) => {
      const q = industrySequence(s)
      return q
        .slice(0, 2)
        .map((x) => `${x.code}:${x.variant}`)
        .join('|')
    })
    assert.equal(new Set(openings).size, SLUGS.length)
  })

  it('both scenario variants and both rule variants are used, so siblings alternate', () => {
    const all = SLUGS.flatMap((s) => industrySequence(s))
    for (const v of ['ledger', 'switch']) assert.ok(all.some((x) => x.code === 'scenarios' && x.variant === v), v)
    for (const v of ['rows', 'boxed']) assert.ok(all.some((x) => x.code === 'compliance' && x.variant === v), v)
  })

  it('public and regulated sectors put the rules before the scenarios', () => {
    for (const slug of ['public-sector-government', 'legal-professional', 'energy-utilities']) {
      const c = codes(slug)
      assert.ok(c.indexOf('compliance') < c.indexOf('scenarios'), slug)
    }
  })

  it('without rules, no two sectors open alike and no section is lost but the rules', () => {
    // The openings are compared by pattern, so the variants of one pattern (rows or icons) still count as the same.
    const kind = (x: { code: string; variant: string }) => (x.code === 'fit' ? (x.variant === 'icons' ? 'RG' : 'IX') : x.code === 'challenges' ? (x.variant === 'pairs' ? 'RG' : x.variant === 'answer' ? 'PR' : 'SA') : `${x.code}:${x.variant}`)
    const openings = SLUGS.map((s) => {
      const q = industrySequence(s, null, { rules: false })
      assert.ok(!q.some((x) => x.code === 'compliance'), s)
      assert.deepEqual(q.map((x) => x.code).sort(), industrySequence(s).map((x) => x.code).filter((c) => c !== 'compliance').sort(), s)
      return q.slice(0, 2).map(kind).join('|')
    })
    assert.equal(new Set(openings).size, SLUGS.length, openings.join(' / '))
  })

  it('an unknown industry takes its group default, else the commerce default', () => {
    assert.equal(industrySequence('x', 'public-social'), GROUP_DEFAULTS['public-social'])
    assert.equal(industrySequence('x', 'financial-professional'), GROUP_DEFAULTS['financial-professional'])
    assert.equal(industrySequence('x', 'nonsense'), GROUP_DEFAULTS['commerce-industry'])
    assert.equal(industrySequence('x'), GROUP_DEFAULTS['commerce-industry'])
  })

  it('presentSections drops what the record or the live site leaves out and keeps the order', () => {
    const present = new Set<IndustrySectionCode>(['challenges', 'scenarios', 'fit', 'faqs', 'enquire'])
    const out = presentSections(industrySequence('insurance'), present).map((s) => s.code)
    assert.deepEqual(out, ['challenges', 'scenarios', 'fit', 'faqs', 'enquire'])
  })
})
