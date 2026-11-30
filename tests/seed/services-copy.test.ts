import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { buildFaqs, FAQ_COPY } from '../../src/seed/data/faqs'
import { withInverseLinks } from '../../src/seed/data/inverse'
import { lexicalWordCount } from '../../src/seed/data/lexical'
import { SERVICE_COPY } from '../../src/seed/data/services-copy'
import { buildTaxonomy, SERVICE_DEFS } from '../../src/seed/data/taxonomy'
import { loadInputs } from '../../src/seed/inputs'

const inputs = loadInputs()
const services = withInverseLinks(buildTaxonomy(inputs), inputs).services
const faqs = buildFaqs()
const banned = /\b(cutting[- ]edge|revolutioni[sz]\w*|leverag\w*|synerg\w*|world[- ]class|seamless\w*|unlock\w*|game[- ]changer\w*|next[- ]gen\w*)\b/i

describe('service copy', () => {
  it('covers exactly the twelve services', () => {
    assert.deepEqual(Object.keys(SERVICE_COPY).sort(), SERVICE_DEFS.map((s) => s.slug).sort())
    assert.deepEqual(Object.keys(FAQ_COPY).sort(), SERVICE_DEFS.map((s) => s.slug).sort())
  })

  for (const def of SERVICE_DEFS) {
    const copy = SERVICE_COPY[def.slug]
    describe(def.slug, () => {
      it('has the right number of items and respects length limits', () => {
        assert.ok(copy.isThisYou.length >= 3 && copy.isThisYou.length <= 4)
        for (const sign of copy.isThisYou) assert.ok(sign.length <= 90, `sign too long (${sign.length}): ${sign}`)
        assert.ok(copy.deliverables.length >= 4 && copy.deliverables.length <= 8)
        for (const d of copy.deliverables) {
          assert.ok(d.title.length <= 40, `deliverable title too long (${d.title.length}): ${d.title}`)
          assert.ok(d.line.length <= 140, `deliverable line too long (${d.line.length}): ${d.line}`)
        }
        assert.equal(copy.deliverySteps.length, 3)
        for (const step of copy.deliverySteps) {
          assert.ok(step.body.length <= 220, `step body too long (${step.body.length}): ${step.title}`)
          assert.match(step.duration, /^\d+–\d+ weeks$/)
        }
        assert.ok(copy.seo.title.length <= 60, `SEO title too long (${copy.seo.title.length})`)
        assert.ok(copy.seo.description.length >= 150 && copy.seo.description.length <= 160, `SEO description is ${copy.seo.description.length}`)
      })

      it('has four to six FAQs of 40 to 90 words', () => {
        const items = FAQ_COPY[def.slug]
        assert.ok(items.length >= 4 && items.length <= 6)
        for (const f of items) assert.ok(f.question.length <= 90, `question too long (${f.question.length}): ${f.question}`)
        const docs = faqs.filter((f) => f.key.startsWith(`faq:${def.slug}:`))
        assert.equal(docs.length, items.length)
        for (const doc of docs) {
          const words = lexicalWordCount(doc.data.answer)
          assert.ok(words >= 40 && words <= 90, `${doc.key} answer is ${words} words`)
          assert.deepEqual(doc.data.scope, [`service:${def.slug}`])
        }
      })

      it('uses no banned words', () => {
        const all = JSON.stringify([copy, FAQ_COPY[def.slug]])
        assert.ok(!banned.test(all))
      })

      it(def.group === 'consulting-delivery' ? 'has three engagement options and no support tiers' : 'has support tiers and no engagement options', () => {
        const doc = services.find((s) => s.key === `service:${def.slug}`)!
        if (def.group === 'consulting-delivery') {
          assert.equal(copy.engagementOptions?.length, 3)
          assert.deepEqual(copy.engagementOptions!.map((o) => o.title), ['Discovery workshop', 'Fixed-scope project', 'Ongoing retainer'])
          for (const o of copy.engagementOptions!) {
            assert.ok(o.body.length <= 160, `option body too long (${o.body.length}): ${def.slug} ${o.title}`)
            assert.ok(o.cta.length <= 24, `button too long (${o.cta.length}): ${o.cta}`)
          }
          assert.equal(doc.refs?.supportTiers, undefined)
          assert.equal(doc.data.engagementOptions && (doc.data.engagementOptions as unknown[]).length, 3)
        } else {
          assert.equal(copy.engagementOptions, undefined)
          assert.equal(doc.data.engagementOptions, undefined)
          assert.ok(doc.refs?.supportTiers && doc.refs.supportTiers.keys.length > 0)
        }
        assert.deepEqual(doc.refs?.faqs.keys, FAQ_COPY[def.slug].map((_, i) => `faq:${def.slug}:${i + 1}`))
      })

      it('keeps every duration unconfirmed in the seeded doc', () => {
        const doc = services.find((s) => s.key === `service:${def.slug}`)!
        for (const step of doc.data.deliverySteps as { durationConfirmed: boolean }[]) assert.equal(step.durationConfirmed, false)
      })
    })
  }

  it('shares no sign or deliverable title between services', () => {
    const signs = Object.values(SERVICE_COPY).flatMap((c) => c.isThisYou.map((s) => s.toLowerCase()))
    assert.equal(new Set(signs).size, signs.length)
    const titles = Object.values(SERVICE_COPY).flatMap((c) => c.deliverables.map((d) => d.title.toLowerCase()))
    assert.equal(new Set(titles).size, titles.length)
  })

  it('has 48 to 72 service FAQs, and every FAQ key is unique', () => {
    const serviceFaqs = faqs.filter((f) => (f.data.scope as string[])[0].startsWith('service:'))
    assert.ok(serviceFaqs.length >= 48 && serviceFaqs.length <= 72)
    assert.equal(new Set(faqs.map((f) => f.key)).size, faqs.length)
  })
})
