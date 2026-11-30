import { token } from '../core'
import { mediaKey } from './media'

/*
 * The three hub pages (inner-pages plan sections 1 to 3): Services, Platforms and Industries. Each is a Pages doc
 * whose layout is built here, with its own hub copy. The copy is new (origin "new"), written in the PRD section 2
 * voice: plain, second person, outcomes before products, no claim the client has not confirmed. The client reviews it
 * on staging. Anything counted (services, platforms, sectors) comes from the records, never from these strings.
 */

export type HubSlug = 'services' | 'platforms' | 'industries'

const BOOK_A_CALL = { label: 'Book a call', href: '/contact#book' }
const SEND_AN_ENQUIRY = { label: 'Send an enquiry', href: '/contact' }

/** The three sectors the Industries hub spotlights: one from each group. */
export const HUB_SPOTLIGHT_INDUSTRIES = ['finance-banking', 'leisure-hospitality', 'public-sector-government']

/** The parent product the Platforms hub draws a family map for. */
export const HUB_FAMILY_PLATFORM = 'power-platform'

function servicesHub(): Record<string, unknown>[] {
  return [
    {
      blockType: 'hero',
      variant: 'plain',
      jump: 'serviceGroups',
      heading: 'Services',
      lead: 'We build the software, apps and automation your business needs, and we look after the Microsoft systems it already runs on. Find the one that fits.',
    },
    {
      blockType: 'proofStrip',
      layout: 'split',
      showProof: false,
      eyebrow: 'Two ways to work with us',
      statement:
        'Some businesses come to us with something to build. Others have systems they depend on and nobody to look after them. We do both, so you can start with a project and add support later, or the other way round.',
    },
    {
      blockType: 'collectionIndex',
      collection: 'services',
      layout: 'cards',
      showFilters: true,
      eyebrow: 'Our services',
      heading: 'Pick the one that fits what you need.',
    },
    { blockType: 'problemRows', source: 'services', limit: 6, eyebrow: 'Problems we solve', heading: 'Does any of this sound like your week?' },
    {
      blockType: 'processSteps',
      layout: 'track',
      eyebrow: 'How we work',
      heading: 'Every service follows the same three steps.',
      intro: 'You always know what happens next and what you will get, whichever service you choose.',
    },
    { blockType: 'proofBand', eyebrow: 'Case studies', heading: 'What this looks like in practice.' },
    {
      blockType: 'ctaBand',
      heading: 'Not sure which service you need?',
      body: 'Tell us what you are trying to fix or build, and we will give you an honest view on where to start.',
      primaryCta: BOOK_A_CALL,
      secondaryCta: SEND_AN_ENQUIRY,
      image: token('media', mediaKey('manchester')),
    },
  ]
}

function platformsHub(): Record<string, unknown>[] {
  return [
    {
      blockType: 'hero',
      variant: 'plain',
      jump: 'platformFamilies',
      heading: 'Platforms',
      lead: 'The Microsoft products we set up, build on and support, explained in plain English. Start with the one you already use, or the problem you want to fix.',
    },
    {
      blockType: 'collectionIndex',
      collection: 'platforms',
      layout: 'cards',
      eyebrow: 'Microsoft platforms',
      heading: 'Choose a platform to see what we do with it.',
    },
    {
      blockType: 'familyMap',
      platform: token('platforms', `platform:${HUB_FAMILY_PLATFORM}`),
      eyebrow: 'Product family',
      heading: 'Power Platform is a family, not one product.',
      intro: 'Apps, automation, reports and chatbots share one set of data and one way of working. Here is how the pieces fit together.',
    },
    {
      blockType: 'proofStrip',
      layout: 'centred',
      showProof: true,
      eyebrow: 'Why TechWise',
      statement: 'We are a Manchester team of Microsoft specialists. We will tell you plainly which product fits your business, and which does not.',
    },
    { blockType: 'problemRows', source: 'platforms', eyebrow: 'Problems we solve', heading: 'Which of these sounds like you?' },
    { blockType: 'latestArticles', layout: 'list', limit: 3, eyebrow: 'Insights', heading: 'Practical guides to choosing and using Microsoft tools.' },
    {
      blockType: 'firstStep',
      layout: 'photo',
      eyebrow: 'Where to start',
      heading: 'Not sure where to start?',
      body: 'Tell us what you use today and what gets in the way. We will suggest a sensible first step, in plain English.',
      cta: BOOK_A_CALL,
      image: token('media', mediaKey('workshop')),
    },
  ]
}

function industriesHub(): Record<string, unknown>[] {
  return [
    {
      blockType: 'hero',
      variant: 'plain',
      jump: 'industryGroups',
      heading: 'Industries',
      lead: 'We work with organisations across finance, commerce and the public sector. Find your sector to see the problems we hear about and how Microsoft tools can help.',
    },
    {
      blockType: 'proofStrip',
      layout: 'split',
      showProof: false,
      eyebrow: 'Sectors we know',
      statement: 'Every sector has its own systems, rules and ways of working. We start by learning yours, then show what Microsoft technology can do inside it.',
    },
    {
      blockType: 'collectionIndex',
      collection: 'industries',
      layout: 'tiles',
      eyebrow: 'Industries',
      heading: 'Choose your sector.',
    },
    {
      blockType: 'scenarioSpotlight',
      eyebrow: 'In practice',
      heading: 'What the tools can do in a sector like yours.',
      industries: HUB_SPOTLIGHT_INDUSTRIES.map((slug) => token('industries', `industry:${slug}`)),
    },
    {
      blockType: 'processSteps',
      layout: 'track',
      eyebrow: 'How we work',
      heading: 'The same three steps in every sector.',
      intro: 'Whatever your sector, we start by listening and agree a plan with you before anything is built.',
    },
    { blockType: 'proofBand', eyebrow: 'Case studies', heading: 'Work we’re proud of.' },
    {
      blockType: 'ctaBand',
      heading: 'Don’t see your sector?',
      body: 'Tell us how your organisation works and where it gets stuck. If Microsoft technology can help, we will say how.',
      primaryCta: BOOK_A_CALL,
      secondaryCta: SEND_AN_ENQUIRY,
      image: token('media', mediaKey('team-meeting')),
    },
  ]
}

const LAYOUTS: Record<HubSlug, () => Record<string, unknown>[]> = {
  services: servicesHub,
  platforms: platformsHub,
  industries: industriesHub,
}

/** The share-card text for each hub (title and description of the page in search results). */
export const HUB_SEO: Record<HubSlug, { title: string; description: string }> = {
  services: {
    title: 'Microsoft Services | TechWise Digital',
    description: 'Software, apps and automation built around how you work, plus support for the Microsoft systems your business runs on. Build with us or have us support it.',
  },
  platforms: {
    title: 'Microsoft Platforms | TechWise Digital',
    description: 'Microsoft 365, Power Platform, Dynamics 365, Azure and more: what each product is for and what we do with it, explained in plain English for business owners.',
  },
  industries: {
    title: 'Industries | TechWise Digital',
    description: 'How Microsoft technology fits finance, commerce and the public sector, with the problems we hear about in each sector and examples of what the tools can do.',
  },
}

export const isHubSlug = (slug: string): slug is HubSlug => slug in LAYOUTS

export const buildHubLayout = (slug: HubSlug): Record<string, unknown>[] => LAYOUTS[slug]()

/** Every string the hub layouts write, for the copy tests. */
export function hubStrings(): string[] {
  const out: string[] = []
  const walk = (value: unknown) => {
    if (typeof value === 'string') out.push(value)
    else if (Array.isArray(value)) value.forEach(walk)
    else if (value && typeof value === 'object' && !('$ref' in value)) Object.values(value).forEach(walk)
  }
  for (const slug of Object.keys(LAYOUTS) as HubSlug[]) walk(buildHubLayout(slug))
  for (const seo of Object.values(HUB_SEO)) walk(seo)
  return out
}
