import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { buildFaqs, INDUSTRY_FAQ_COPY } from '../../src/seed/data/faqs'
import { INDUSTRY_COPY } from '../../src/seed/data/industries-copy'
import { lexicalWordCount } from '../../src/seed/data/lexical'
import { buildTaxonomy, INDUSTRY_DEFS } from '../../src/seed/data/taxonomy'
import { loadInputs } from '../../src/seed/inputs'

const industryDocs = buildTaxonomy(loadInputs()).industries
const faqs = buildFaqs()
const banned = /\b(cutting[- ]edge|revolutioni[sz]\w*|leverag\w*|synerg\w*|world[- ]class|seamless\w*|unlock\w*|game[- ]changer\w*|next[- ]gen\w*)\b/i
/** Wording that would present a scenario as client work, or claim certification or compliance. */
const overclaims = /\b(we helped|our client|we worked with|we are (?:fca|iso|cyber essentials)[- ]?(?:certified|compliant)|makes you compliant|guarantees? compliance|fully compliant)\b/i

describe('industry copy', () => {
  it('covers exactly the ten industries', () => {
    assert.deepEqual(Object.keys(INDUSTRY_COPY).sort(), INDUSTRY_DEFS.map((i) => i.slug).sort())
    assert.deepEqual(Object.keys(INDUSTRY_FAQ_COPY).sort(), INDUSTRY_DEFS.map((i) => i.slug).sort())
  })

  for (const def of INDUSTRY_DEFS) {
    const copy = INDUSTRY_COPY[def.slug]
    describe(def.slug, () => {
      it('respects the counts and length limits', () => {
        assert.ok(copy.challenges.length >= 3 && copy.challenges.length <= 4)
        for (const c of copy.challenges) {
          assert.ok(c.title.length <= 60, `challenge title too long (${c.title.length}): ${c.title}`)
          assert.ok(c.body.length <= 220, `challenge body too long (${c.body.length}): ${c.title}`)
        }
        assert.ok(copy.scenarios.length >= 2 && copy.scenarios.length <= 3)
        for (const s of copy.scenarios) {
          assert.ok(s.title.length <= 70, `scenario title too long (${s.title.length}): ${s.title}`)
          assert.ok(s.body.length <= 300, `scenario body too long (${s.body.length}): ${s.title}`)
        }
        assert.ok(copy.compliance.length >= 1 && copy.compliance.length <= 3)
        for (const c of copy.compliance) assert.ok(c.body.length <= 220, `compliance body too long (${c.body.length}): ${c.label}`)
        assert.ok(copy.seo.title.length <= 60, `SEO title is ${copy.seo.title.length}`)
        assert.ok(copy.seo.description.length >= 150 && copy.seo.description.length <= 160, `SEO description is ${copy.seo.description.length}`)
      })

      it('flags every compliance note for client review in the seeded doc', () => {
        const doc = industryDocs.find((d) => d.key === `industry:${def.slug}`)!
        const rows = doc.data.compliance as { requiresClientReview: boolean }[]
        assert.equal(rows.length, copy.compliance.length)
        for (const row of rows) assert.equal(row.requiresClientReview, true)
        assert.equal((doc.data.scenarios as unknown[]).length, copy.scenarios.length)
      })

      it('has four to five FAQs of 40 to 90 words', () => {
        const items = INDUSTRY_FAQ_COPY[def.slug]
        assert.ok(items.length >= 4 && items.length <= 5)
        for (const f of items) assert.ok(f.question.length <= 90, `question too long: ${f.question}`)
        const docs = faqs.filter((f) => f.key.startsWith(`faq:industry:${def.slug}:`))
        assert.equal(docs.length, items.length)
        for (const doc of docs) {
          const words = lexicalWordCount(doc.data.answer)
          assert.ok(words >= 40 && words <= 90, `${doc.key} answer is ${words} words`)
          assert.deepEqual(doc.data.scope, [`industry:${def.slug}`])
        }
        const industry = industryDocs.find((d) => d.key === `industry:${def.slug}`)!
        assert.equal(industry.refs?.faqs.keys.length, items.length)
      })

      it('uses no banned words and makes no client-work or certification claims', () => {
        const all = JSON.stringify([copy, INDUSTRY_FAQ_COPY[def.slug]])
        assert.ok(!banned.test(all))
        assert.ok(!overclaims.test(all))
      })

      it('writes each scenario as an example, not as client work', () => {
        for (const s of copy.scenarios) assert.match(s.body, /\b(could|would)\b/i, `scenario is not conditional: ${s.title}`)
      })
    })
  }

  it('shares no challenge title between industries', () => {
    const titles = Object.values(INDUSTRY_COPY).flatMap((c) => c.challenges.map((x) => x.title.toLowerCase()))
    assert.equal(new Set(titles).size, titles.length)
  })

  it('shares no scenario title between industries', () => {
    const titles = Object.values(INDUSTRY_COPY).flatMap((c) => c.scenarios.map((x) => x.title.toLowerCase()))
    assert.equal(new Set(titles).size, titles.length)
  })
})
