import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { buildArticles } from '../../src/seed/data/articles'
import { INDUSTRY_SUMMARIES, PLATFORM_OUTCOMES, SERVICE_OUTCOMES } from '../../src/seed/data/copy'
import { buildHomeLayout } from '../../src/seed/data/home'
import { HOW_WE_WORK_COPY } from '../../src/seed/data/how-we-work'
import { lexicalWordCount, markdownToLexical } from '../../src/seed/data/lexical'
import { PROBLEM_DEFS } from '../../src/seed/data/problems'
import { INDUSTRY_DEFS, PLATFORM_DEFS, SERVICE_DEFS } from '../../src/seed/data/taxonomy'

describe('one-line copy', () => {
  it('has a service outcome of up to 90 characters for every service', () => {
    for (const s of SERVICE_DEFS) {
      const text = SERVICE_OUTCOMES[s.slug]
      assert.ok(text, s.slug)
      assert.ok(text.length <= 90, `${s.slug}: ${text.length}`)
    }
  })
  it('has a platform outcome of up to 90 characters for every platform', () => {
    for (const p of PLATFORM_DEFS) {
      const text = PLATFORM_OUTCOMES[p.slug]
      assert.ok(text, p.slug)
      assert.ok(text.length <= 90, `${p.slug}: ${text.length}`)
    }
  })
  it('has an industry summary of up to 120 characters for every industry', () => {
    for (const i of INDUSTRY_DEFS) {
      const text = INDUSTRY_SUMMARIES[i.slug]
      assert.ok(text, i.slug)
      assert.ok(text.length <= 120, `${i.slug}: ${text.length}`)
    }
  })
  it('keeps every navSummary within the field limit', () => {
    for (const d of [...SERVICE_DEFS, ...PLATFORM_DEFS]) assert.ok(d.navSummary.length <= 70, d.slug)
  })
})

describe('problem statements', () => {
  it('has 15, each fixed by exactly one existing service or platform', () => {
    assert.equal(PROBLEM_DEFS.length, 15)
    const services = new Set(SERVICE_DEFS.map((s) => s.slug))
    const platforms = new Set(PLATFORM_DEFS.map((p) => p.slug))
    for (const p of PROBLEM_DEFS) {
      assert.ok((p.fix.kind === 'service' ? services : platforms).has(p.fix.slug), p.statement)
    }
    assert.equal(new Set(PROBLEM_DEFS.map((p) => p.statement)).size, 15)
  })
  it('flags six for the home page, all with different fixes', () => {
    const home = PROBLEM_DEFS.filter((p) => p.home)
    assert.equal(home.length, 6)
    assert.equal(new Set(home.map((p) => `${p.fix.kind}:${p.fix.slug}`)).size, 6)
  })
})

describe('How We Work copy', () => {
  it('has a summary of up to 160 characters for each of the three steps', () => {
    assert.equal(HOW_WE_WORK_COPY.steps.length, 3)
    for (const step of HOW_WE_WORK_COPY.steps) {
      assert.ok(step.summary.length <= 160)
      for (const field of ['whatHappens', 'whatYouGet', 'howLong', 'whoIsInvolved'] as const) assert.ok(step[field].length > 0)
    }
  })
  it('has a line of up to 80 characters for each of the six add-ons', () => {
    const lines = Object.values(HOW_WE_WORK_COPY.addOnLines)
    assert.equal(lines.length, 6)
    for (const line of lines) assert.ok(line.length <= 80, line)
  })
})

describe('launch articles', () => {
  const articles = buildArticles()
  it('has the three PRD articles, seeded as drafts', () => {
    assert.deepEqual(
      articles.map((a) => a.data.title),
      [
        'Is your business ready for Copilot? A readiness checklist',
        'Power Apps or the spreadsheet? How to tell',
        'Choosing Business Central: what to ask before you start',
      ],
    )
    assert.ok(articles.every((a) => a.draft === true))
  })
  it('runs to 700 to 900 words with H2 headings and a list', () => {
    for (const a of articles) {
      const body = a.data.body as { root: { children: { type: string; tag?: string }[] } }
      const words = lexicalWordCount(body)
      assert.ok(words >= 700 && words <= 900, `${a.key}: ${words} words`)
      assert.ok(body.root.children.some((n) => n.type === 'heading' && n.tag === 'h2'))
      assert.ok(body.root.children.some((n) => n.type === 'list'))
    }
  })
  it('fits the field limits and the SEO rules', () => {
    for (const a of articles) {
      const d = a.data as { excerpt: string; seo: { title: string; description: string }; publishedAt: string; authorName: string }
      assert.ok(d.excerpt.length <= 200)
      assert.ok(d.seo.title.length <= 60)
      assert.ok(d.seo.description.length >= 150 && d.seo.description.length <= 160, `${a.key}: ${d.seo.description.length}`)
      assert.match(d.publishedAt, /^2026-11-/)
      assert.equal(d.authorName, 'TechWise Digital team')
    }
  })
  it('states no prices', () => {
    for (const a of articles) assert.doesNotMatch(JSON.stringify(a.data.body), /£\s?\d/)
  })
})

describe('markdown to Lexical', () => {
  it('turns headings, lists and links into nodes', () => {
    const state = markdownToLexical('Intro [a link](/contact#book).\n\n## Heading\n\n- one\n- two\n\n1. first\n2. second') as {
      root: { children: { type: string; listType?: string }[] }
    }
    assert.deepEqual(state.root.children.map((n) => n.type), ['paragraph', 'heading', 'list', 'list'])
    assert.equal(state.root.children[2].listType, 'bullet')
    assert.equal(state.root.children[3].listType, 'number')
    assert.equal(lexicalWordCount(state), 8)
  })
})

describe('home page layout', () => {
  const layout = buildHomeLayout()
  it('has the twelve blocks in the PRD order', () => {
    assert.deepEqual(
      layout.map((b) => b.blockType),
      ['hero', 'proofStrip', 'familyCards', 'problemRows', 'serviceAccordion', 'processSteps', 'platformRow', 'industryRail', 'proofBand', 'upcomingSessions', 'latestArticles', 'ctaBand'],
    )
  })
  it('keeps the supplied headings and buttons word for word', () => {
    const hero = layout[0] as { heading: string; primaryCta: unknown; secondaryCta: unknown }
    assert.equal(hero.heading, 'Microsoft technology that fits how you work.')
    assert.deepEqual(hero.primaryCta, { label: 'Book a call', href: '/contact#book' })
    assert.deepEqual(hero.secondaryCta, { label: 'Explore services', href: '/services' })
    const cta = layout[11] as { heading: string; secondaryCta: unknown }
    assert.equal(cta.heading, 'Got a project in mind?')
    assert.deepEqual(cta.secondaryCta, { label: 'Send an enquiry', href: '/contact' })
  })
  it('keeps the written intro lines short', () => {
    const words = (s: string) => s.split(/\s+/).length
    assert.ok(words((layout[1] as { statement: string }).statement) <= 45)
    // What we do: the former intro line is now the heading under the "What we do" eyebrow.
    assert.ok(words((layout[2] as { heading: string }).heading) <= 25)
    assert.ok(words((layout[5] as { intro: string }).intro) <= 25)
    assert.ok(words((layout[11] as { body: string }).body) <= 25)
  })
  it('lists the five services', () => {
    assert.equal((layout[4] as { services: unknown[] }).services.length, 5)
  })
})
