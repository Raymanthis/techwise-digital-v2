import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { buildHubLayout, HUB_FAMILY_PLATFORM, HUB_SEO, HUB_SPOTLIGHT_INDUSTRIES, hubStrings } from '../../src/seed/data/hubs'
import { buildPages, PAGE_DEFS, pagePath } from '../../src/seed/data/pages'
import { INDUSTRY_DEFS, PLATFORM_DEFS } from '../../src/seed/data/taxonomy'

const banned = /\b(cutting[- ]edge|revolutioni[sz]\w*|leverag\w*|synerg\w*|world[- ]class|seamless\w*|unlock\w*|game[- ]changer\w*|next[- ]gen\w*)\b/i
const types = (slug: 'services' | 'platforms' | 'industries') => buildHubLayout(slug).map((b) => `${b.blockType}`)

describe('hub pages', () => {
  it('are in PAGE_DEFS at /services, /platforms and /industries', () => {
    for (const slug of ['services', 'platforms', 'industries']) {
      const def = PAGE_DEFS.find((p) => p.slug === slug)
      assert.ok(def, `${slug} is missing from PAGE_DEFS`)
      assert.equal(pagePath(def), `/${slug}`)
    }
  })

  it('carry their layouts and SEO in the seeded page docs', () => {
    const docs = buildPages()
    for (const slug of ['services', 'platforms', 'industries'] as const) {
      const doc = docs.find((d) => d.key === `page:${slug}`)!
      assert.deepEqual(types(slug), (doc.data.layout as { blockType: string }[]).map((b) => b.blockType))
      assert.ok((doc.data.layout as unknown[]).length >= 7)
      assert.equal((doc.data.seo as { title: string }).title, HUB_SEO[slug].title)
    }
  })

  it('open on a plain hero with the right jump list, and keep the planned sequences', () => {
    const hero = (slug: 'services' | 'platforms' | 'industries') => buildHubLayout(slug)[0]
    assert.deepEqual([hero('services').variant, hero('services').jump], ['plain', 'serviceGroups'])
    assert.deepEqual([hero('platforms').variant, hero('platforms').jump], ['plain', 'platformFamilies'])
    assert.deepEqual([hero('industries').variant, hero('industries').jump], ['plain', 'industryGroups'])
    assert.deepEqual(types('services'), ['hero', 'proofStrip', 'collectionIndex', 'problemRows', 'processSteps', 'proofBand', 'ctaBand'])
    assert.deepEqual(types('platforms'), ['hero', 'collectionIndex', 'familyMap', 'proofStrip', 'problemRows', 'latestArticles', 'firstStep'])
    assert.deepEqual(types('industries'), ['hero', 'proofStrip', 'collectionIndex', 'scenarioSpotlight', 'processSteps', 'proofBand', 'ctaBand'])
  })

  it('point at records that exist', () => {
    assert.ok(PLATFORM_DEFS.some((p) => p.slug === HUB_FAMILY_PLATFORM))
    assert.equal(HUB_SPOTLIGHT_INDUSTRIES.length, 3)
    for (const slug of HUB_SPOTLIGHT_INDUSTRIES) assert.ok(INDUSTRY_DEFS.some((i) => i.slug === slug), slug)
    const groups = new Set(HUB_SPOTLIGHT_INDUSTRIES.map((s) => INDUSTRY_DEFS.find((i) => i.slug === s)!.group))
    assert.equal(groups.size, 3, 'one spotlight sector per group')
  })

  it('keeps the copy in house style', () => {
    for (const text of hubStrings()) assert.ok(!banned.test(text), `banned word in: ${text}`)
    for (const [slug, seo] of Object.entries(HUB_SEO)) {
      assert.ok(seo.title.length <= 60, `${slug} SEO title is ${seo.title.length}`)
      assert.ok(seo.description.length >= 150 && seo.description.length <= 160, `${slug} SEO description is ${seo.description.length}`)
    }
  })
})
