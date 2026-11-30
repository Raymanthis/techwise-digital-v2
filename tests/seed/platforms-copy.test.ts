import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { ARTICLE_DEFS } from '../../src/seed/data/articles'
import { buildFaqs, PLATFORM_FAQ_COPY } from '../../src/seed/data/faqs'
import { lexicalWordCount } from '../../src/seed/data/lexical'
import { PLATFORM_COPY } from '../../src/seed/data/platforms-copy'
import { buildTaxonomy, PLATFORM_DEFS, SERVICE_DEFS } from '../../src/seed/data/taxonomy'
import { loadInputs } from '../../src/seed/inputs'

const inputs = loadInputs()
const platformDocs = buildTaxonomy(inputs).platforms
const faqs = buildFaqs()
const banned = /\b(cutting[- ]edge|revolutioni[sz]\w*|leverag\w*|synerg\w*|world[- ]class|seamless\w*|unlock\w*|game[- ]changer\w*|next[- ]gen\w*)\b/i
const serviceSlugs = new Set(SERVICE_DEFS.map((s) => s.slug))
const courseSlugs = new Set(inputs.courses.map((c) => c.slug))
const articleSlugs = new Set(ARTICLE_DEFS.map((a) => a.slug))

describe('platform copy', () => {
  it('covers exactly the eleven platforms', () => {
    assert.deepEqual(Object.keys(PLATFORM_COPY).sort(), PLATFORM_DEFS.map((p) => p.slug).sort())
    assert.deepEqual(Object.keys(PLATFORM_FAQ_COPY).sort(), PLATFORM_DEFS.map((p) => p.slug).sort())
  })

  for (const def of PLATFORM_DEFS) {
    const copy = PLATFORM_COPY[def.slug]
    describe(def.slug, () => {
      it('respects the counts and length limits', () => {
        assert.ok(copy.uses.length >= 3 && copy.uses.length <= 5)
        for (const u of copy.uses) {
          assert.ok(u.problem.length <= 80, `problem too long (${u.problem.length}): ${u.problem}`)
          assert.ok(u.line.length <= 140, `line too long (${u.line.length}): ${u.line}`)
        }
        assert.ok(copy.whatWeDo.length >= 3 && copy.whatWeDo.length <= 5)
        for (const w of copy.whatWeDo) assert.ok(w.line.length <= 120, `row too long (${w.line.length}): ${w.line}`)
        assert.ok(copy.whereToStart.title.length <= 50)
        assert.ok(copy.whereToStart.body.length <= 220, `start body is ${copy.whereToStart.body.length}`)
        assert.ok(copy.whereToStart.ctaLabel.length <= 24, `button is ${copy.whereToStart.ctaLabel.length}`)
        assert.ok(copy.seo.title.length <= 60, `SEO title is ${copy.seo.title.length}`)
        assert.ok(copy.seo.description.length >= 150 && copy.seo.description.length <= 160, `SEO description is ${copy.seo.description.length}`)
      })

      it('uses each verb once and points at real services, courses and articles', () => {
        const verbs = copy.whatWeDo.map((w) => w.verb)
        assert.equal(new Set(verbs).size, verbs.length)
        for (const w of copy.whatWeDo) assert.ok(serviceSlugs.has(w.service), `unknown service ${w.service}`)
        for (const c of copy.courses) assert.ok(courseSlugs.has(c), `unknown course ${c}`)
        for (const a of copy.articles) assert.ok(articleSlugs.has(a), `unknown article ${a}`)
      })

      it('has four to six FAQs of 40 to 90 words', () => {
        const items = PLATFORM_FAQ_COPY[def.slug]
        assert.ok(items.length >= 4 && items.length <= 6)
        for (const f of items) assert.ok(f.question.length <= 90, `question too long: ${f.question}`)
        const docs = faqs.filter((f) => f.key.startsWith(`faq:platform:${def.slug}:`))
        assert.equal(docs.length, items.length)
        for (const doc of docs) {
          const words = lexicalWordCount(doc.data.answer)
          assert.ok(words >= 40 && words <= 90, `${doc.key} answer is ${words} words`)
          assert.deepEqual(doc.data.scope, [`platform:${def.slug}`])
        }
      })

      it('uses no banned words and is wired into the seeded doc', () => {
        assert.ok(!banned.test(JSON.stringify([copy, PLATFORM_FAQ_COPY[def.slug]])))
        const doc = platformDocs.find((d) => d.key === `platform:${def.slug}`)!
        assert.equal((doc.data.uses as unknown[]).length, copy.uses.length)
        assert.equal(doc.refs?.faqs.keys.length, PLATFORM_FAQ_COPY[def.slug].length)
        assert.deepEqual(doc.data.alsoCovers, def.alsoCovers)
      })
    })
  }

  it('shares no use problem between platforms', () => {
    const problems = Object.values(PLATFORM_COPY).flatMap((c) => c.uses.map((u) => u.problem.toLowerCase()))
    assert.equal(new Set(problems).size, problems.length)
  })

  it('varies the first step across platforms', () => {
    const titles = Object.values(PLATFORM_COPY).map((c) => c.whereToStart.title.toLowerCase())
    assert.equal(new Set(titles).size, titles.length)
  })

  it('lists Power Automate and Copilot Studio only on Power Platform', () => {
    for (const doc of platformDocs) {
      if (doc.key === 'platform:power-platform') assert.deepEqual(doc.data.alsoCovers, ['Power Automate', 'Copilot Studio'])
      else assert.equal(doc.data.alsoCovers, undefined)
    }
  })
})
