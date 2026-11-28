import { InputError, loadInputs } from './inputs'
import { buildCaseStudies, buildCertifications, buildRoles, buildSupportTiers, buildTeam, buildTestimonials } from './data/company'
import { withInverseLinks } from './data/inverse'
import { buildMedia } from './data/media'
import { buildPages } from './data/pages'
import { buildTaxonomy, INDUSTRY_DEFS, PLATFORM_DEFS, SERVICE_DEFS } from './data/taxonomy'
import { buildCourses, buildSessions } from './data/training'

/* pnpm seed:validate
   Checks every input file against its zod schema, checks the seed data's slugs against proposed-ia.md and
   content-model.md, and builds every seed doc to prove the data converts. Exits 1 with a readable path on error. */

function fail(message: string): never {
  throw new InputError('seed data', message)
}

function main(): void {
  const inputs = loadInputs()

  const slugs = {
    services: SERVICE_DEFS.map((s) => s.slug),
    platforms: PLATFORM_DEFS.map((p) => p.slug),
    industries: INDUSTRY_DEFS.map((i) => i.slug),
  }
  if (slugs.services.length !== 12 || slugs.platforms.length !== 11 || slugs.industries.length !== 10) {
    fail(`expected 12 services, 11 platforms and 10 industries, found ${slugs.services.length}, ${slugs.platforms.length}, ${slugs.industries.length}`)
  }

  for (const [kind, list] of Object.entries(slugs)) {
    for (const slug of list) {
      if (!inputs.proposedIa.includes(`\`${slug}\``)) {
        throw new InputError(inputs.files.proposedIa, `the ${kind} slug "${slug}" in the seed data is not listed in the taxonomy section`)
      }
    }
  }

  const reconciliation = inputs.contentModel.split('## Taxonomy reconciliation')[1] ?? ''
  for (const match of reconciliation.matchAll(/`\/(services|platforms|industries)\/([a-z0-9-]+)`/g)) {
    const [, kind, slug] = match
    if (!slugs[kind as keyof typeof slugs].includes(slug)) {
      throw new InputError(inputs.files.contentModel, `taxonomy reconciliation names /${kind}/${slug}, which the seed data does not create`)
    }
  }

  // Building every doc proves the sample records convert (names resolve, results have figures, courses have summaries).
  const taxonomy = withInverseLinks(buildTaxonomy(inputs), inputs)
  const counts = {
    services: taxonomy.services.length,
    platforms: taxonomy.platforms.length,
    industries: taxonomy.industries.length,
    media: buildMedia(inputs).length,
    team: buildTeam(inputs).length,
    courses: buildCourses(inputs).length,
    sessions: buildSessions(inputs).length,
    caseStudies: buildCaseStudies(inputs).length,
    testimonials: buildTestimonials(inputs).length,
    certifications: buildCertifications(inputs).length,
    roles: buildRoles(inputs).length,
    supportTiers: buildSupportTiers(inputs).length,
    pages: buildPages().length,
  }

  console.log(`seed:validate OK (inputs read from ${inputs.dir})`)
  console.log(Object.entries(counts).map(([k, v]) => `  ${k}: ${v}`).join('\n'))
  console.log(`  redirects: ${inputs.redirects.length}, link-map rows: ${inputs.linkMap.length}`)
}

try {
  main()
} catch (error) {
  console.error(`seed:validate failed: ${error instanceof InputError ? error.message : (error as Error).message}`)
  process.exit(1)
}
