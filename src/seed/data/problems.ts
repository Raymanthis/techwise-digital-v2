import { refOne, type SeedDoc } from '../core'

/* Problem statements for the home page and the service and platform pages (PRD section 6.1). Each one is fixed
   by exactly one service or platform. `home` marks the six shown on the home page, chosen to spread across
   different fixes. */

type ProblemDef = { statement: string; fix: { kind: 'service' | 'platform'; slug: string }; home?: boolean }

export const PROBLEM_DEFS: ProblemDef[] = [
  { statement: 'Our sales team lives in spreadsheets.', fix: { kind: 'platform', slug: 'dynamics-365' }, home: true },
  { statement: 'We type the same orders into three different systems.', fix: { kind: 'service', slug: 'software-development-integrations' }, home: true },
  { statement: 'Nobody trusts the monthly report until someone has checked it by hand.', fix: { kind: 'platform', slug: 'power-bi' }, home: true },
  { statement: 'We bought Copilot licences and hardly anyone uses them.', fix: { kind: 'service', slug: 'learning-skills' }, home: true },
  { statement: 'Our team spends hours every week on jobs a computer could do.', fix: { kind: 'service', slug: 'ai-automation' }, home: true },
  { statement: 'Something breaks in Microsoft 365 and nobody knows who to call.', fix: { kind: 'service', slug: 'microsoft-365-support' }, home: true },
  { statement: 'Paper forms and phone photos get typed up back at the office.', fix: { kind: 'platform', slug: 'power-apps' } },
  { statement: 'Our website is slow, and only one person can change it.', fix: { kind: 'service', slug: 'web-development-support' } },
  { statement: 'Our finance system and our stock system never quite agree.', fix: { kind: 'platform', slug: 'business-central' } },
  { statement: 'We want customers to order from an app, and we have nobody to build it.', fix: { kind: 'service', slug: 'mobile-web-apps' } },
  { statement: 'Our documents are scattered across email, shared drives and laptops.', fix: { kind: 'platform', slug: 'sharepoint' } },
  { statement: 'Our staff find the software confusing, so they work around it.', fix: { kind: 'service', slug: 'user-centred-design' } },
  { statement: 'We have plenty of ideas for our software and no clear order to do them in.', fix: { kind: 'service', slug: 'product-management' } },
  { statement: 'Our servers and cloud accounts are looked after by whoever has time.', fix: { kind: 'service', slug: 'cloud-infrastructure-support' } },
  { statement: 'The app that runs our business is old, and nobody dares touch it.', fix: { kind: 'service', slug: 'application-support' } },
]

export function buildProblems(): SeedDoc[] {
  return PROBLEM_DEFS.map((p, index) => ({
    key: `problem:${index + 1}`,
    data: {
      statement: p.statement,
      showOnHome: Boolean(p.home),
      order: index + 1,
      provenance: { origin: 'new', note: 'Written for the launch site in the PRD section 6.1 style.' },
    },
    refs: {
      ...(p.fix.kind === 'service'
        ? { fixService: refOne('services', `service:${p.fix.slug}`) }
        : { fixPlatform: refOne('platforms', `platform:${p.fix.slug}`) }),
    },
  }))
}
