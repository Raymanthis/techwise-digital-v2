import { token } from '../core'
import { mediaKey } from './media'

/* The home page layout (PRD section 6.1), block by block, in the order the PRD gives. */

const BOOK_A_CALL = { label: 'Book a call', href: '/contact#book' }

const HOME_SERVICES = [
  'microsoft-365-support',
  'ai-automation',
  'software-development-integrations',
  'dynamics-365-support',
  'learning-skills',
]

export function buildHomeLayout(): Record<string, unknown>[] {
  return [
    {
      blockType: 'hero',
      variant: 'photo',
      heading: 'Microsoft technology that fits how you work.',
      lead: 'We design, build and look after Microsoft 365, Power Platform, Dynamics 365 and custom software for UK businesses — from Manchester since 2016.',
      primaryCta: BOOK_A_CALL,
      secondaryCta: { label: 'Explore services', href: '/services' },
      image: token('media', mediaKey('hero')),
    },
    {
      blockType: 'proofStrip',
      heading: 'Trusted by Manchester businesses',
      statement:
        'We help owners and IT leads in UK businesses get more from Microsoft technology: setting it up, building on it, looking after it and training the people who use it.',
    },
    {
      blockType: 'familyCards',
      eyebrow: 'What we do',
      heading: 'Four ways we help, from building something new to keeping it running and teaching your team to use it.',
      lines: {
        consultingDelivery: 'Design and build software, apps and automation around how you work.',
        managedServices: 'Support for the Microsoft systems your business runs on.',
        platforms: 'The Microsoft products we implement, explained plainly.',
        training: 'Live, instructor-led courses for people and teams.',
      },
    },
    { blockType: 'problemRows', eyebrow: 'Problems we solve', heading: 'Sound familiar?', limit: 6 },
    {
      blockType: 'serviceAccordion',
      eyebrow: 'Our services',
      services: HOME_SERVICES.map((slug) => token('services', `service:${slug}`)),
    },
    {
      blockType: 'processSteps',
      eyebrow: 'How we work',
      heading: 'Three steps from first call to go-live.',
      intro: 'Every project follows the same simple path, so you always know what happens next and what you will get.',
    },
    { blockType: 'platformRow', eyebrow: 'Platforms', heading: 'The Microsoft platforms we work with' },
    { blockType: 'industryRail', eyebrow: 'Industries', heading: 'Sectors we know' },
    { blockType: 'proofBand', eyebrow: 'Case studies', heading: 'Work we’re proud of' },
    { blockType: 'upcomingSessions', eyebrow: 'Training', heading: 'Upcoming training', limit: 3 },
    { blockType: 'latestArticles', eyebrow: 'Insights', heading: 'Practical guides to choosing and using Microsoft tools.', limit: 3 },
    {
      blockType: 'ctaBand',
      heading: 'Got a project in mind?',
      body: 'Tell us what you want to fix or build, and we will give you an honest view on how to get there.',
      primaryCta: BOOK_A_CALL,
      secondaryCta: { label: 'Send an enquiry', href: '/contact' },
      image: token('media', mediaKey('manchester')),
    },
  ]
}
