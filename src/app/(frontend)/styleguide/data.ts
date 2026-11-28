/* Style guide demo content. Drawn from the PRD's taxonomy; facts are sample values (Ofcom drama-range phone
   number). The page's real header and footer come from the CMS; this feeds the in-place demos only. */
import type { HeaderData } from '@/components/chrome/Header'
import type { SelectOption } from '@/components/ui/Select'

/** The seat line under a demo seat meter. */
export const demoSeatsText = (capacity: number, booked: number) =>
  capacity - booked <= 0 ? 'Full — join the waitlist' : `${capacity - booked} of ${capacity} seats left`

const IMG = '/images/styleguide'
export const img = (slot: string) => `${IMG}/${slot}.webp`

export const slug = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const SERVICES = {
  'Consulting & Delivery': [
    ['User-Centred Design', 'Research and design that start from how people actually work'],
    ['Product Management', 'A clear roadmap and someone who owns it'],
    ['Software Development & Integrations', 'Custom software, and systems that talk to each other'],
    ['Web Development & Support', 'Fast, accessible websites you can keep up to date'],
    ['Mobile & Web Apps', 'Apps for your team or your customers'],
    ['AI & Automation', 'Copilot, agents and flows that take repetitive work away'],
    ['Learning & Skills', 'Adoption and change training so new tools get used'],
  ],
  'Managed Services': [
    ['Cloud & Infrastructure Support', 'Azure and on-site kit, monitored and patched'],
    ['Data Platform Support', 'Reports and pipelines that stay accurate'],
    ['Microsoft 365 Support', 'Email, Teams, SharePoint and security, looked after'],
    ['Dynamics 365 Support', 'CRM and ERP help from people who know your setup'],
    ['Application Support', 'Fixes and small changes for the apps you rely on'],
  ],
} as const

export const PLATFORMS = {
  'Modern Work': [['Microsoft 365', 'Email, Teams and files'], ['Microsoft Copilot', 'AI in the tools you use'], ['SharePoint', 'Intranets and documents']],
  'Business Applications': [
    ['Dynamics 365', 'Sales and customer service (CRM)'],
    ['Business Central', 'Finance and operations (ERP)'],
    ['Power Platform', 'Apps, automation and data'],
    ['Power Apps', 'Replace the spreadsheet'],
    ['Power BI', 'Reports people trust'],
  ],
  'Cloud & Development': [['Azure', 'Hosting, data and AI services'], ['Azure DevOps', 'Plan, build and ship'], ['Microsoft .NET', 'Software that lasts']],
} as const

export const INDUSTRIES = {
  'Financial & Professional': ['Finance & Banking', 'Insurance', 'Legal & Professional'],
  'Commerce & Industry': ['Leisure & Hospitality', 'Retail', 'Manufacturing', 'Energy & Utilities'],
  'Public & Social': ['Public Sector & Government', 'Healthcare', 'Education'],
} as const

export const COURSES = [
  { slug: 'power-platform-fundamentals', title: 'Microsoft Power Platform Fundamentals', topic: 'Power Platform', level: 'Beginner' as const, days: '2 days', price: '£495', date: '14 Jan 2027', capacity: 12, booked: 6 },
  { slug: 'ai-for-software-web-development', title: 'AI for Software & Web Development', topic: 'AI', level: 'Intermediate' as const, days: '1 day', price: '£295', date: '28 Jan 2027', capacity: 12, booked: 10 },
  { slug: 'serverless-azure-app-service', title: 'Serverless Computing: Azure App Service', topic: 'Azure', level: 'Advanced' as const, days: '1 day', price: '£295', date: '11 Feb 2027', capacity: 10, booked: 10 },
]

const toLinks = (rows: readonly (readonly [string, string])[], base: string) => rows.map(([label, summary]) => ({ label, summary, href: `${base}/${slug(label)}` }))
const photo = (slot: string, alt: string) => ({ src: img(slot), alt })

export const HEADER: HeaderData = {
  utility: {
    phone: '0161 496 0732',
    email: 'hello@techwise-digital.co.uk',
    notice: { text: 'Next course: Power Platform Fundamentals, 14 Jan', linkLabel: 'Enrol', href: '/training/power-platform-fundamentals' },
    linkedin: '#',
  },
  search: { href: '/search', label: 'Search the site' },
  labels: { home: 'TechWise Digital, home', openMenu: 'Open menu', closeMenu: 'Close menu', menu: 'Menu' },
  cta: { label: 'Book a call', href: '/contact#book' },
  nav: [
    {
      label: 'Services',
      href: '/services',
      mega: {
        introTitle: 'Services', introLine: 'What we do: design, build and look after systems that fit how you work.', hubLabel: 'All 12 services', hubHref: '/services',
        columns: Object.entries(SERVICES).map(([title, rows]) => ({ title, links: toLinks(rows, '/services') })),
        featured: { image: photo('team-meeting', 'A team mapping a process on sticky notes'), eyebrow: 'How we work', title: 'Three steps, from discovery to support.', href: '/how-we-work' },
        action: { label: 'Book a call', href: '/contact#book' },
      },
    },
    {
      label: 'Platforms',
      href: '/platforms',
      mega: {
        introTitle: 'Platforms', introLine: 'What we work with: the Microsoft products, explained in business terms.', hubLabel: 'All platforms', hubHref: '/platforms',
        columns: Object.entries(PLATFORMS).map(([title, rows]) => ({ title, links: toLinks(rows, '/platforms') })),
        featured: { image: photo('training', 'A learner on a live online course'), eyebrow: 'Insight', title: 'Is your business ready for Copilot? A checklist.', href: '/insights/copilot-readiness-checklist' },
        action: { label: 'Talk to a Microsoft specialist', href: '/contact' },
      },
    },
    {
      label: 'Industries',
      href: '/industries',
      mega: {
        introTitle: 'Industries', introLine: 'Ten sectors we know well, in three families.', hubLabel: 'All industries', hubHref: '/industries',
        columns: Object.entries(INDUSTRIES).map(([title, names]) => ({ title, links: names.map((n) => ({ label: n, href: `/industries/${slug(n)}` })) })),
        featured: { image: photo('dashboard', 'A reporting dashboard on a desk monitor'), eyebrow: 'Case study', title: 'A Manchester broker cut quote time by a third.', href: '/case-studies' },
        action: { label: 'Book a call', href: '/contact#book' },
      },
    },
    {
      label: 'Training',
      href: '/training',
      mega: {
        introTitle: 'Training', introLine: 'Live, instructor-led Microsoft and AI courses.', hubLabel: 'All courses', hubHref: '/training',
        columns: [
          { title: 'Upcoming', links: COURSES.map((c) => ({ label: c.title, summary: `${c.date} · ${c.price} · ${c.capacity - c.booked ? `${c.capacity - c.booked} seats left` : 'Full'}`, href: `/training/${c.slug}` })) },
          { title: 'Browse', links: [{ label: 'All courses', href: '/training' }, { label: 'Team and private training', href: '/training/teams' }, { label: 'Training FAQs', href: '/training#faqs' }] },
        ],
        featured: { image: photo('instructor', 'A trainer presenting to a small group'), eyebrow: 'Next session · 14 Jan', title: 'Power Platform Fundamentals', href: '/training/power-platform-fundamentals' },
        action: { label: 'Enrol now', href: '/training' },
      },
    },
    { label: 'About', href: '/about' },
    { label: 'Insights', href: '/insights' },
    { label: 'Contact', href: '/contact' },
  ],
}

export const INTEREST_OPTIONS: SelectOption[] = [
  ...Object.values(SERVICES).flat().map(([l]) => ({ value: `s-${slug(l)}`, label: l, group: 'Services' })),
  ...Object.values(PLATFORMS).flat().map(([l]) => ({ value: `p-${slug(l)}`, label: l, group: 'Platforms' })),
  ...COURSES.map((c) => ({ value: `t-${slug(c.title)}`, label: c.title, group: 'Training', hint: c.date })),
  { value: 'other', label: 'Something else', group: 'Other' },
]

export const HEARD_OPTIONS: SelectOption[] = [
  { value: 'search', label: 'Search engine' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'referral', label: 'Recommended by someone' },
  { value: 'event', label: 'An event or meetup' },
  { value: 'microsoft', label: 'Microsoft partner directory' },
  { value: 'existing', label: 'I’m already a client' },
  { value: 'other', label: 'Other' },
]

export const TOPIC_OPTIONS: SelectOption[] = [
  { value: 'ai', label: 'AI', hint: '1 course' },
  { value: 'power-platform', label: 'Power Platform', hint: '1 course' },
  { value: 'azure', label: 'Azure', hint: '1 course' },
  { value: 'm365', label: 'Microsoft 365', hint: 'None yet', disabled: true },
]

export const SORT_OPTIONS: SelectOption[] = [
  { value: 'date', label: 'Soonest first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

export const TEAM_SIZE_OPTIONS: SelectOption[] = ['1–5', '6–10', '11–20', '21–50', '50+'].map((v) => ({ value: v, label: `${v} people` }))
