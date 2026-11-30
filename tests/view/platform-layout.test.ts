import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { allocateSurfaces } from '../../src/components/page/Band'
import { PLANNED_PLATFORMS, platformSequence, wantsInk, type PlatformSection } from '../../src/lib/view/platform-layout'

const SLUGS = ['microsoft-365', 'microsoft-copilot', 'sharepoint', 'dynamics-365', 'business-central', 'power-platform', 'power-apps', 'power-bi', 'azure', 'azure-devops', 'dotnet']

/** A pattern name for the variety rule: the section kind with its variant. */
const pattern = (s: PlatformSection) => ('as' in s ? `${s.kind}:${s.as}` : s.kind)
/** The surfaces the plan's table gives each page's bands, after the ink opener (every section present). */
const EXPECTED: Record<string, string[]> = {
  'microsoft-365': ['paper', 'ink', 'paper', 'white', 'paper', 'white'],
  'microsoft-copilot': ['paper', 'white', 'ink', 'paper', 'white'],
  sharepoint: ['paper', 'ink', 'paper', 'white', 'paper', 'white'],
  'dynamics-365': ['paper', 'white', 'ink', 'paper', 'white', 'paper'],
  'business-central': ['paper', 'ink', 'paper', 'white', 'paper'],
  'power-platform': ['paper', 'white', 'ink', 'paper', 'white', 'paper', 'white'],
  'power-apps': ['paper', 'white', 'paper', 'ink', 'paper', 'white', 'paper'],
  'power-bi': ['paper', 'ink', 'paper', 'white', 'paper'],
  azure: ['paper', 'ink', 'paper', 'white', 'paper'],
  'azure-devops': ['paper', 'ink', 'paper', 'white', 'paper'],
  dotnet: ['paper', 'ink', 'paper', 'white', 'paper', 'white'],
}

describe('platform sequences', () => {
  it('plan all eleven platforms', () => {
    assert.deepEqual([...PLANNED_PLATFORMS].sort(), [...SLUGS].sort())
  })

  it('end every page with questions (where present) and the enquiry form', () => {
    for (const slug of SLUGS) {
      const seq = platformSequence(slug)
      assert.equal(seq.at(-1)?.kind, 'enquire', slug)
      assert.equal(seq.at(-2)?.kind, 'faqs', slug)
    }
  })

  it('open each page differently (first two sections)', () => {
    const openings = SLUGS.map((s) => platformSequence(s).slice(0, 2).map(pattern).join(' · '))
    assert.equal(new Set(openings).size, SLUGS.length, openings.join('\n'))
  })

  it('give the plan’s surfaces to each page', () => {
    for (const slug of SLUGS) {
      const seq = platformSequence(slug)
      assert.deepEqual(allocateSurfaces(seq.map((s) => ({ ink: wantsInk(s) }))), EXPECTED[slug], slug)
    }
  })

  it('keep any one pattern off more than 60 % of the section’s 12 pages, the hub included (frame patterns excepted)', () => {
    const counts = new Map<string, number>()
    for (const slug of SLUGS) {
      const kinds = new Set(platformSequence(slug).map(pattern))
      for (const k of kinds) counts.set(k, (counts.get(k) ?? 0) + 1)
    }
    for (const [k, n] of counts) {
      if (k === 'faqs:split' || k === 'faqs:stacked' || k === 'enquire') continue
      assert.ok(n / (SLUGS.length + 1) <= 0.6, `${k} on ${n} of ${SLUGS.length + 1}`)
    }
  })

  it('carry the family map only on Power Platform', () => {
    for (const slug of SLUGS) assert.equal(platformSequence(slug).some((s) => s.kind === 'family'), slug === 'power-platform', slug)
  })

  it('never put two ink bands together', () => {
    for (const slug of SLUGS) {
      const seq = platformSequence(slug)
      seq.forEach((s, i) => assert.ok(!(wantsInk(s) && i > 0 && wantsInk(seq[i - 1])), slug))
    }
  })

  it('fall back to the family default for a platform the table does not name', () => {
    assert.ok(platformSequence('power-automate', 'business-applications').some((s) => s.kind === 'problems'))
    assert.ok(platformSequence('new-cloud-thing', 'cloud-development').some((s) => s.kind === 'start' && s.as === 'band'))
    assert.equal(platformSequence('mystery', null).at(-1)?.kind, 'enquire')
  })
})
