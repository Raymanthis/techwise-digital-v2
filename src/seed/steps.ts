import { type Seeder, type Step } from './core'
import { buildCaseStudies, buildCertifications, buildRoles, buildSupportTiers, buildTeam, buildTestimonials } from './data/company'
import { buildArticles } from './data/articles'
import { buildFactSheet } from './data/facts'
import { buildFaqs } from './data/faqs'
import { buildFooter, buildHeader } from './data/chrome'
import { buildHowWeWork } from './data/how-we-work'
import { withInverseLinks } from './data/inverse'
import { buildMedia } from './data/media'
import { buildPages } from './data/pages'
import { buildProblems } from './data/problems'
import { buildSeoDefaults, buildSiteCopy, buildSwitches } from './data/site'
import { buildTaxonomy } from './data/taxonomy'
import { buildTopics } from './data/topics'
import { buildCourses, buildSessions } from './data/training'
import type { Inputs } from './inputs'

async function collection(seeder: Seeder, slug: string, docs: Parameters<Seeder['upsert']>[1][]): Promise<void> {
  for (const doc of docs) await seeder.upsert(slug, doc)
}

/** Creates the first admin from SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD when no user exists yet. Never logs the password. */
async function adminStep(seeder: Seeder): Promise<void> {
  const { totalDocs } = await seeder.payload.count({ collection: 'users', overrideAccess: true })
  if (totalDocs > 0) {
    seeder.bump('unchanged')
    return
  }
  const email = process.env.SEED_ADMIN_EMAIL?.trim()
  const password = process.env.SEED_ADMIN_PASSWORD
  if (!email || !password) {
    seeder.warn('No users exist and SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD are not both set in .env, so no admin was created')
    return
  }
  if (seeder.options.dryRun) {
    seeder.log(`  would create the first admin user (${email})`)
    seeder.bump('created')
    return
  }
  await seeder.payload.create({
    collection: 'users',
    data: { email, password, name: 'TechWise admin', roles: ['admin'] },
    overrideAccess: true,
  })
  seeder.bump('created')
  seeder.log(`  created the first admin user (${email}); the password is in .env as SEED_ADMIN_PASSWORD`)
}

export function buildSteps(inputs: Inputs): Step[] {
  const taxonomy = () => withInverseLinks(buildTaxonomy(inputs), inputs)
  return [
    { name: 'admin', run: adminStep },
    { name: 'media', run: (s) => collection(s, 'media', buildMedia(inputs)) },
    { name: 'facts', run: (s) => s.upsertGlobal('fact-sheet', { key: 'global:fact-sheet', data: buildFactSheet(inputs) }) },
    { name: 'switches', run: (s) => s.upsertGlobal('switches', { key: 'global:switches', data: buildSwitches() }) },
    { name: 'seo', run: (s) => s.upsertGlobal('seo-defaults', { key: 'global:seo-defaults', data: buildSeoDefaults(inputs) }) },
    { name: 'site-copy', run: (s) => s.upsertGlobal('site-copy', { key: 'global:site-copy', data: buildSiteCopy() }) },
    { name: 'topics', run: (s) => collection(s, 'topics', buildTopics()) },
    { name: 'faqs', run: (s) => collection(s, 'faqs', buildFaqs()) },
    {
      name: 'taxonomy',
      run: async (s) => {
        const { services, platforms, industries } = taxonomy()
        await collection(s, 'services', services)
        await collection(s, 'platforms', platforms)
        await collection(s, 'industries', industries)
      },
    },
    { name: 'problems', run: (s) => collection(s, 'problems', buildProblems()) },
    { name: 'articles', run: (s) => collection(s, 'articles', buildArticles()) },
    { name: 'how-we-work', run: (s) => s.upsertGlobal('how-we-work', { key: 'global:how-we-work', data: buildHowWeWork(inputs) }) },
    { name: 'support-tiers', run: (s) => collection(s, 'support-tiers', buildSupportTiers(inputs)) },
    { name: 'team', run: (s) => collection(s, 'team-members', buildTeam(inputs)) },
    { name: 'courses', run: (s) => collection(s, 'courses', buildCourses(inputs)) },
    { name: 'sessions', run: (s) => collection(s, 'sessions', buildSessions(inputs)) },
    { name: 'case-studies', run: (s) => collection(s, 'case-studies', buildCaseStudies(inputs)) },
    { name: 'testimonials', run: (s) => collection(s, 'testimonials', buildTestimonials(inputs)) },
    { name: 'certifications', run: (s) => collection(s, 'certifications', buildCertifications(inputs)) },
    { name: 'roles', run: (s) => collection(s, 'roles', buildRoles(inputs)) },
    { name: 'header', run: (s) => s.upsertGlobal('header', { key: 'global:header', data: buildHeader() }) },
    { name: 'footer', run: (s) => s.upsertGlobal('footer', { key: 'global:footer', data: buildFooter() }) },
    { name: 'pages', run: (s) => collection(s, 'pages', buildPages()) },
  ]
}
