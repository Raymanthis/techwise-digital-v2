import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import { refMany, refOne, type SeedDoc } from '../core'
import { markdownToLexical } from './lexical'
import { mediaKey } from './media'

const here = path.dirname(fileURLToPath(import.meta.url))

type ArticleDef = {
  slug: string
  title: string
  file: string
  topic: string
  image: string
  platforms: string[]
  relatedService: string
  excerpt: string
  publishedAt: string
  seoTitle: string
  seoDescription: string
  focusPhrase: string
}

/**
 * The three launch articles (PRD section 9). Written for staging review: facts about Microsoft products were
 * checked against Microsoft Learn on 28 November 2026 and no prices or licensing terms are stated.
 */
export const ARTICLE_DEFS: ArticleDef[] = [
  {
    slug: 'is-your-business-ready-for-copilot',
    title: 'Is your business ready for Copilot? A readiness checklist',
    file: 'copilot-readiness.md',
    topic: 'copilot',
    image: 'training',
    platforms: ['microsoft-copilot', 'microsoft-365'],
    relatedService: 'ai-automation',
    excerpt: 'Seven questions to answer before you switch Copilot on, from who can see what to who checks the output.',
    publishedAt: '2026-11-04',
    seoTitle: 'Is your business ready for Copilot? A checklist',
    seoDescription:
      'Seven plain-English checks before you roll out Copilot: permissions, labels, requirements, real tasks, review, training and ownership. Start with a small pilot.',
    focusPhrase: 'Copilot readiness',
  },
  {
    slug: 'power-apps-or-the-spreadsheet',
    title: 'Power Apps or the spreadsheet? How to tell',
    file: 'power-apps-or-spreadsheet.md',
    topic: 'power-platform',
    image: 'workshop',
    platforms: ['power-apps', 'power-platform'],
    relatedService: 'mobile-web-apps',
    excerpt: 'When a spreadsheet is the right tool, when it has become a risk, and the 500-record limit that catches teams out.',
    publishedAt: '2026-11-12',
    seoTitle: 'Power Apps or the spreadsheet? How to tell',
    seoDescription:
      'Signs your spreadsheet has outgrown itself, signs it has not, and what to check before building a Power Apps app, including the delegation limit and licensing.',
    focusPhrase: 'Power Apps or spreadsheet',
  },
  {
    slug: 'choosing-business-central',
    title: 'Choosing Business Central: what to ask before you start',
    file: 'choosing-business-central.md',
    topic: 'business-central',
    image: 'dashboard',
    platforms: ['business-central', 'dynamics-365'],
    relatedService: 'dynamics-365-support',
    excerpt: 'Eleven questions for your partner and your team, from data migration to how Microsoft updates reach you.',
    publishedAt: '2026-11-19',
    seoTitle: 'Choosing Business Central: what to ask first',
    seoDescription:
      'Eleven questions to ask before a Business Central project: scope, data migration, extensions, integrations, updates, training, cost and support after go-live.',
    focusPhrase: 'choosing Business Central',
  },
]

export function articleMarkdown(def: ArticleDef): string {
  return fs.readFileSync(path.join(here, 'articles', def.file), 'utf8')
}

export function buildArticles(): SeedDoc[] {
  return ARTICLE_DEFS.map((def, index) => ({
    key: `article:${def.slug}`,
    /** Staging reads drafts, and the client publishes after review. */
    draft: true,
    hashExtra: { draft: true },
    data: {
      title: def.title,
      slug: def.slug,
      authorName: 'TechWise Digital team',
      publishedAt: new Date(`${def.publishedAt}T09:00:00.000Z`).toISOString(),
      excerpt: def.excerpt,
      body: markdownToLexical(articleMarkdown(def)),
      seo: { title: def.seoTitle, description: def.seoDescription, focusPhrase: def.focusPhrase },
      provenance: { origin: 'new', note: `Launch article ${index + 1} of 3 (PRD section 9). Draft for the client's review.` },
    },
    refs: {
      topic: refOne('topics', `topic:${def.topic}`),
      image: refOne('media', mediaKey(def.image)),
      platforms: refMany('platforms', def.platforms.map((p) => `platform:${p}`)),
      relatedService: refOne('services', `service:${def.relatedService}`),
    },
  }))
}
