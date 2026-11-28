import { token } from '../core'
import { PLATFORM_DEFS, SERVICE_DEFS } from './taxonomy'

/* Header and footer structure, taken from the style guide demo (nav labels, mega intro lines, button, legal links).
   Dates and article links in the demo were placeholders, so the top-strip notice is generic and the featured slots
   are automatic except the Services one, which points at a page that exists. */

const mediaToken = (slot: string) => token('media', `media:${slot}`)

export function buildHeader(): Record<string, unknown> {
  return {
    utility: {
      showPhone: true,
      showEmail: true,
      notice: { text: 'Live online training, with places on every course.', linkLabel: 'See courses', href: '/training' },
      showLinkedIn: true,
    },
    nav: [
      {
        label: 'Services',
        href: '/services',
        megaKind: 'services',
        mega: {
          introTitle: 'Services',
          introLine: 'What we do: design, build and look after systems that fit how you work.',
          hubLabel: `All ${SERVICE_DEFS.length} services`,
          hubHref: '/services',
          featuredMode: 'manual',
          featuredEyebrow: 'How we work',
          featuredTitle: 'Three steps, from discovery to support.',
          featuredHref: '/how-we-work',
          featuredImage: mediaToken('team-meeting'),
          actionLabel: 'Book a call',
          actionHref: '/contact#book',
        },
      },
      {
        label: 'Platforms',
        href: '/platforms',
        megaKind: 'platforms',
        mega: {
          introTitle: 'Platforms',
          introLine: 'What we work with: the Microsoft products, explained in business terms.',
          hubLabel: 'All platforms',
          hubHref: '/platforms',
          featuredMode: 'auto',
          actionLabel: 'Talk to a Microsoft specialist',
          actionHref: '/contact',
        },
      },
      {
        label: 'Industries',
        href: '/industries',
        megaKind: 'industries',
        mega: {
          introTitle: 'Industries',
          introLine: 'Ten sectors we know well, in three families.',
          hubLabel: 'All industries',
          hubHref: '/industries',
          featuredMode: 'auto',
          actionLabel: 'Book a call',
          actionHref: '/contact#book',
        },
      },
      {
        label: 'Training',
        href: '/training',
        megaKind: 'training',
        mega: {
          introTitle: 'Training',
          introLine: 'Live, instructor-led Microsoft and AI courses.',
          hubLabel: 'All courses',
          hubHref: '/training',
          featuredMode: 'auto',
          actionLabel: 'Enrol now',
          actionHref: '/training',
        },
      },
      { label: 'About', href: '/about', megaKind: 'none' },
      { label: 'Insights', href: '/insights', megaKind: 'none' },
      { label: 'Contact', href: '/contact', megaKind: 'none' },
    ],
    cta: { label: 'Book a call', href: '/contact#book' },
  }
}

export const COMPANY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'How We Work', href: '/how-we-work' },
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Careers', href: '/careers' },
  { label: 'Insights', href: '/insights' },
  { label: 'Training', href: '/training' },
  { label: 'Contact', href: '/contact' },
]

export const LEGAL_LINKS = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Cookies', href: '/cookies' },
  { label: 'Terms', href: '/terms' },
  { label: 'Training terms', href: '/training-terms' },
  { label: 'Accessibility', href: '/accessibility' },
  { label: 'Sitemap', href: '/sitemap' },
  { label: 'Manage cookies', href: '#manage-cookies' },
]

export function buildFooter(): Record<string, unknown> {
  return {
    newsletter: { eyebrow: 'Newsletter', heading: 'One practical Microsoft tip a month. No sales emails.' },
    columns: [
      { title: 'Services', source: 'services', limit: SERVICE_DEFS.length },
      { title: 'Platforms', source: 'platforms', limit: Math.min(6, PLATFORM_DEFS.length) },
      { title: 'Industries', source: 'industries', limit: 6 },
      { title: 'Company', source: 'company', links: COMPANY_LINKS },
    ],
    legalLinks: LEGAL_LINKS,
  }
}
