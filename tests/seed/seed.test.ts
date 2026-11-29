import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import * as lucide from 'lucide-react'

import { validateSlug } from '../../src/fields/slug'
import { parseCsv } from '../../src/seed/csv'
import { buildCaseStudies, buildCertifications, buildRoles, buildSupportTiers, buildTeam, buildTestimonials } from '../../src/seed/data/company'
import { withInverseLinks } from '../../src/seed/data/inverse'
import { buildPages } from '../../src/seed/data/pages'
import {
  buildTaxonomy,
  INDUSTRY_DEFS,
  PLATFORM_DEFS,
  relationMaps,
  SERVICE_DEFS,
  technologies,
} from '../../src/seed/data/taxonomy'
import { buildTopics } from '../../src/seed/data/topics'
import { buildCourses, buildSessions, outlineRows } from '../../src/seed/data/training'
import { canonicalJson, seedHash } from '../../src/seed/hash'
import { loadInputs } from '../../src/seed/inputs'
import { londonToUtc } from '../../src/seed/london'

const inputs = loadInputs()

describe('UK time to UTC', () => {
  it('keeps winter times as they are', () => {
    assert.equal(londonToUtc('2027-02-10', '16:00').toISOString(), '2027-02-10T16:00:00.000Z')
  })
  it('takes an hour off in summer', () => {
    assert.equal(londonToUtc('2027-04-15', '16:00').toISOString(), '2027-04-15T15:00:00.000Z')
    assert.equal(londonToUtc('2027-09-13', '09:00').toISOString(), '2027-09-13T08:00:00.000Z')
  })
  it('switches on the last Sunday of March (28 March 2027)', () => {
    assert.equal(londonToUtc('2027-03-27', '12:00').toISOString(), '2027-03-27T12:00:00.000Z')
    assert.equal(londonToUtc('2027-03-28', '12:00').toISOString(), '2027-03-28T11:00:00.000Z')
  })
  it('switches back on the last Sunday of October (31 October 2027)', () => {
    assert.equal(londonToUtc('2027-10-30', '12:00').toISOString(), '2027-10-30T11:00:00.000Z')
    assert.equal(londonToUtc('2027-10-31', '12:00').toISOString(), '2027-10-31T12:00:00.000Z')
  })
})

describe('seed sessions', () => {
  const sessions = buildSessions(inputs)
  it('converts every sample session across BST and keeps the zone', () => {
    assert.equal(sessions.length, 9)
    for (const s of sessions) {
      assert.equal(s.data.startsAt_tz, 'Europe/London')
      assert.equal(s.data.endsAt_tz, 'Europe/London')
      assert.ok(new Date(s.data.endsAt as string) > new Date(s.data.startsAt as string))
    }
    const april = sessions.find((s) => s.key === 'session:serverless-computing-azure-app-service:2027-04-15T15:00:00.000Z')
    assert.ok(april, 'the 15 April 16:00 session is stored as 15:00 UTC')
    assert.equal(april.data.endsAt, '2027-04-15T17:00:00.000Z')
  })
  it('has unique keys', () => {
    assert.equal(new Set(sessions.map((s) => s.key)).size, sessions.length)
  })
})

describe('hashing', () => {
  it('ignores key order and undefined values', () => {
    assert.equal(canonicalJson({ b: 1, a: [{ d: 1, c: undefined, e: 2 }] }), canonicalJson({ a: [{ e: 2, d: 1 }], b: 1 }))
    assert.equal(seedHash({ x: 1, y: 2 }), seedHash({ y: 2, x: 1 }))
    assert.notEqual(seedHash({ x: 1 }), seedHash({ x: 2 }))
  })
})

describe('slugs', () => {
  const v = validateSlug as unknown as (value: string, options: object) => true | string
  it('accepts product names that end in a long number and rejects "-2" suffixes', () => {
    assert.equal(v('microsoft-365', {}), true)
    assert.equal(v('dynamics-365', {}), true)
    assert.notEqual(v('power-platform-2', {}), true)
  })
})

describe('taxonomy seed data', () => {
  const taxonomy = withInverseLinks(buildTaxonomy(inputs), inputs)
  it('has 12 services, 11 platforms and 10 industries with unique slugs', () => {
    assert.equal(SERVICE_DEFS.length, 12)
    assert.equal(PLATFORM_DEFS.length, 11)
    assert.equal(INDUSTRY_DEFS.length, 10)
    for (const list of [SERVICE_DEFS, PLATFORM_DEFS, INDUSTRY_DEFS]) {
      assert.equal(new Set(list.map((d) => d.slug)).size, list.length)
    }
  })
  it('gives every service 2 to 4 platforms and 2 to 4 industries that exist', () => {
    const platforms = new Set(PLATFORM_DEFS.map((p) => p.slug))
    const industries = new Set(INDUSTRY_DEFS.map((i) => i.slug))
    for (const s of SERVICE_DEFS) {
      assert.ok(s.platforms.length >= 2 && s.platforms.length <= 4, `${s.slug} platforms`)
      assert.ok(s.industries.length >= 2 && s.industries.length <= 4, `${s.slug} industries`)
      assert.ok(s.platforms.every((p) => platforms.has(p)), `${s.slug} platform slugs`)
      assert.ok(s.industries.every((i) => industries.has(i)), `${s.slug} industry slugs`)
      assert.ok(s.reason.length > 20, `${s.slug} has a reason`)
    }
  })
  it('points every platform and industry at the services that deliver it', () => {
    const { servicesByPlatform, servicesByIndustry, platformsByIndustry } = relationMaps()
    for (const p of PLATFORM_DEFS) assert.ok((servicesByPlatform.get(p.slug) ?? []).length >= 1, `${p.slug} has services`)
    for (const i of INDUSTRY_DEFS) {
      assert.ok((servicesByIndustry.get(i.slug) ?? []).length >= 1, `${i.slug} has services`)
      const count = platformsByIndustry.get(i.slug)?.length ?? 0
      assert.ok(count >= 2 && count <= 4, `${i.slug} has 2 to 4 platforms`)
    }
  })
  it('matches the needs, groups, parents and icons in the plan', () => {
    const need = (slug: string) => SERVICE_DEFS.find((s) => s.slug === slug)!.needs
    assert.deepEqual(need('user-centred-design'), ['build-new', 'improve'])
    assert.deepEqual(need('web-development-support'), ['build-new', 'keep-running'])
    assert.deepEqual(need('mobile-web-apps'), ['build-new'])
    assert.deepEqual(need('learning-skills'), ['skill-up'])
    assert.deepEqual(need('microsoft-365-support'), ['keep-running'])
    assert.deepEqual(
      SERVICE_DEFS.map((s) => s.icon),
      ['pen-tool', 'briefcase', 'code-2', 'globe', 'smartphone', 'sparkles', 'graduation-cap', 'cloud', 'database', 'mail', 'users', 'wrench'],
    )
    assert.equal(SERVICE_DEFS.filter((s) => s.group === 'consulting-delivery').length, 7)
    assert.equal(SERVICE_DEFS.filter((s) => s.group === 'managed-services').length, 5)
    const parent = (slug: string) => PLATFORM_DEFS.find((p) => p.slug === slug)!.parent
    assert.equal(parent('power-apps'), 'power-platform')
    assert.equal(parent('power-bi'), 'power-platform')
    assert.deepEqual(PLATFORM_DEFS.find((p) => p.slug === 'power-platform')!.alsoCovers, ['Power Automate', 'Copilot Studio'])
    assert.equal(INDUSTRY_DEFS.filter((i) => i.group === 'public-social').length, 3)
  })
  it('uses icons that exist in Lucide', () => {
    const exports = lucide as unknown as Record<string, unknown>
    const pascal = (name: string) => name.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('')
    const icons = [...SERVICE_DEFS, ...PLATFORM_DEFS, ...INDUSTRY_DEFS].map((d) => d.icon)
    for (const icon of icons) assert.ok(pascal(icon) in exports, `Lucide has ${icon}`)
  })
  it('cleans the technology list', () => {
    assert.deepEqual(technologies(['Next Js', 'Microsoft', 'Node Js', 'Vue Js', '.NET']), ['Next.js', 'Node.js', 'Vue.js', '.NET'])
    const techDocs = taxonomy.services.filter((d) => d.data.technologies)
    for (const doc of techDocs) assert.ok(!(doc.data.technologies as string[]).includes('Microsoft'))
    // The two web and software services carry the cleaned list from the live site; the others name their own tools (services-copy.ts).
    for (const key of ['service:software-development-integrations', 'service:web-development-support']) {
      assert.ok((techDocs.find((d) => d.key === key)!.data.technologies as string[]).includes('Next.js'))
    }
  })
  it('marks every taxonomy doc as existing, sourced from taxonomy.json', () => {
    for (const doc of [...taxonomy.services, ...taxonomy.platforms, ...taxonomy.industries]) {
      const p = doc.data.provenance as { origin: string; source: string }
      assert.equal(p.origin, 'existing')
      assert.ok(p.source.endsWith('taxonomy.json'))
    }
  })
  it('links support tiers to managed services only, and case studies to the services they name', () => {
    const managed = taxonomy.services.filter((d) => d.refs?.supportTiers)
    assert.equal(managed.length, 5)
    assert.ok(managed.every((d) => (d.data.group as string) === 'managed-services'))
    assert.ok(taxonomy.services.some((d) => d.refs?.caseStudies))
  })
})

describe('sample record seed data', () => {
  it('builds the expected numbers of docs, all flagged as samples', () => {
    const counts = {
      team: buildTeam(inputs),
      tiers: buildSupportTiers(inputs),
      cases: buildCaseStudies(inputs),
      testimonials: buildTestimonials(inputs),
      certifications: buildCertifications(inputs),
      roles: buildRoles(inputs),
      courses: buildCourses(inputs),
    }
    assert.deepEqual(
      Object.fromEntries(Object.entries(counts).map(([k, v]) => [k, v.length])),
      { team: 7, tiers: 3, cases: 4, testimonials: 6, certifications: 6, roles: 2, courses: 3 },
    )
    for (const docs of Object.values(counts)) {
      for (const doc of docs) {
        assert.equal(doc.data.isSample, true, doc.key)
        assert.equal((doc.data.provenance as { origin: string }).origin, 'sample')
      }
    }
  })
  it('gives the first four team members a portrait and trainers a bio', () => {
    const team = buildTeam(inputs)
    assert.equal(team.filter((d) => d.refs?.photo).length, 4)
    const trainers = team.filter((d) => d.data.isTrainer)
    assert.deepEqual(trainers.map((d) => d.data.name).sort(), ['Linh Pham', 'Tomasz Kowal'])
    assert.ok(trainers.every((d) => typeof d.data.trainerBio === 'string'))
  })
  it('stores course prices in pence and points each course at a trainer', () => {
    const courses = buildCourses(inputs)
    assert.deepEqual(courses.map((c) => c.data.basePrice), [3000, 3000, 149500])
    assert.ok(courses.every((c) => c.data.priceIsSample === true && c.refs?.trainer))
  })
  it('uses the PRD course slugs while keeping stable seed keys', () => {
    const courses = buildCourses(inputs)
    assert.deepEqual(courses.map((c) => c.data.slug), ['ai-for-software-web-development', 'serverless-azure-app-service', 'power-platform-fundamentals'])
    assert.deepEqual(courses.map((c) => c.key), [
      'course:ai-for-software-and-web-development',
      'course:serverless-computing-azure-app-service',
      'course:microsoft-power-platform-fundamentals',
    ])
  })
  it('turns flat and day-by-day outlines into label and items', () => {
    assert.deepEqual(outlineRows([{ segment: 'Welcome' }]), [{ label: 'Welcome', items: [] }])
    assert.deepEqual(outlineRows([{ day: 2, title: 'Power Apps', topics: ['Screens'] }]), [
      { label: 'Day 2: Power Apps', items: [{ text: 'Screens' }] },
    ])
  })
  it('writes salaries as readable ranges', () => {
    assert.equal(buildRoles(inputs)[0].data.salaryRange, '£42,000 to £55,000 a year')
  })
})

describe('other seed data', () => {
  it('has 8 topics and at least 14 pages with unique slugs', () => {
    assert.equal(buildTopics().length, 8)
    const pages = buildPages()
    assert.ok(pages.length >= 14)
    assert.equal(new Set(pages.map((p) => p.key)).size, pages.length)
  })
})

describe('csv reader', () => {
  it('handles quotes, commas inside quotes and CRLF', () => {
    const rows = parseCsv('a,b,c\r\n1,"two, with comma","say ""hi"""\r\n\r\n4,5,6\r\n')
    assert.deepEqual(rows, [
      { a: '1', b: 'two, with comma', c: 'say "hi"' },
      { a: '4', b: '5', c: '6' },
    ])
  })
})
