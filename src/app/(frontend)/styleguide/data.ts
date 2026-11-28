/* Style guide demo content. Drawn from the PRD's taxonomy; facts are sample values (Ofcom drama-range phone
   number) until Phase 1's fact sheet. In the real site all of this comes from the CMS. */
import type { FooterData } from '@/components/chrome/Footer'
import type { HeaderData } from '@/components/chrome/Header'
import type { SelectOption } from '@/components/ui/Select'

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

const toLinks = (rows: readonly (readonly [string, string])[], base: string) => rows.map(([label, line]) => ({ label, line, href: `${base}/${slug(label)}` }))

export const HEADER: HeaderData = {
  utility: {
    phone: '0161 496 0732',
    email: 'hello@techwise-digital.co.uk',
    notice: { text: 'Next course: Power Platform Fundamentals, 14 Jan', linkLabel: 'Enrol', href: '/training/power-platform-fundamentals' },
    linkedin: '#',
  },
  cta: { label: 'Book a call', href: '/contact#book' },
  nav: [
    {
      label: 'Services',
      href: '/services',
      mega: {
        intro: { title: 'Services', line: 'What we do: design, build and look after systems that fit how you work.', hubLabel: 'All 12 services', hubHref: '/services' },
        groups: Object.entries(SERVICES).map(([title, rows]) => ({ title, links: toLinks(rows, '/services') })),
        featured: { image: img('team-meeting'), alt: 'A team mapping a process on sticky notes', eyebrow: 'How we work', title: 'Three steps, from discovery to support.', href: '/how-we-work' },
        action: { label: 'Book a call', href: '/contact#book' },
      },
    },
    {
      label: 'Platforms',
      href: '/platforms',
      mega: {
        intro: { title: 'Platforms', line: 'What we work with: the Microsoft products, explained in business terms.', hubLabel: 'All platforms', hubHref: '/platforms' },
        groups: Object.entries(PLATFORMS).map(([title, rows]) => ({ title, links: toLinks(rows, '/platforms') })),
        featured: { image: img('training'), alt: 'A learner on a live online course', eyebrow: 'Insight', title: 'Is your business ready for Copilot? A checklist.', href: '/insights/copilot-readiness-checklist' },
        action: { label: 'Talk to a Microsoft specialist', href: '/contact' },
      },
    },
    {
      label: 'Industries',
      href: '/industries',
      mega: {
        intro: { title: 'Industries', line: 'Ten sectors we know well, in three families.', hubLabel: 'All industries', hubHref: '/industries' },
        groups: Object.entries(INDUSTRIES).map(([title, names]) => ({ title, links: names.map((n) => ({ label: n, href: `/industries/${slug(n)}` })) })),
        featured: { image: img('dashboard'), alt: 'A reporting dashboard on a desk monitor', eyebrow: 'Case study', title: 'A Manchester broker cut quote time by a third.', href: '/case-studies' },
        action: { label: 'Book a call', href: '/contact#book' },
      },
    },
    {
      label: 'Training',
      href: '/training',
      mega: {
        intro: { title: 'Training', line: 'Live, instructor-led Microsoft and AI courses.', hubLabel: 'All courses', hubHref: '/training' },
        groups: [
          { title: 'Upcoming', links: COURSES.map((c) => ({ label: c.title, line: `${c.date} · ${c.price} · ${c.capacity - c.booked ? `${c.capacity - c.booked} seats left` : 'Full'}`, href: `/training/${c.slug}` })) },
          { title: 'Browse', links: [{ label: 'All courses', href: '/training' }, { label: 'Team and private training', href: '/training/teams' }, { label: 'Training FAQs', href: '/training#faqs' }] },
        ],
        featured: { image: img('instructor'), alt: 'A trainer presenting to a small group', eyebrow: 'Next session · 14 Jan', title: 'Power Platform Fundamentals', href: '/training/power-platform-fundamentals' },
        action: { label: 'Enrol now', href: '/training' },
      },
    },
    { label: 'About', href: '/about' },
    { label: 'Insights', href: '/insights' },
    { label: 'Contact', href: '/contact' },
  ],
}

export const FOOTER: FooterData = {
  positioning: 'A Manchester IT services company and Microsoft-focused tech agency. Since 2016.',
  address: ['First floor, Swan Building', '20 Swan Street', 'Manchester M4 5JW'],
  phone: HEADER.utility.phone,
  email: HEADER.utility.email,
  socials: { linkedin: '#', x: '#', instagram: '#', youtube: '#' },
  columns: [
    { title: 'Services', links: Object.values(SERVICES).flat().map(([l]) => ({ label: l, href: `/services/${slug(l)}` })) },
    {
      title: 'Platforms',
      links: ['Microsoft 365', 'Microsoft Copilot', 'Dynamics 365', 'Business Central', 'Power Platform', 'Azure'].map((l) => ({ label: l, href: `/platforms/${slug(l)}` })),
    },
    {
      title: 'Industries',
      links: ['Finance & Banking', 'Insurance', 'Legal & Professional', 'Manufacturing', 'Healthcare', 'Education'].map((l) => ({ label: l, href: `/industries/${slug(l)}` })),
    },
    {
      title: 'Company',
      links: ['About', 'How We Work', 'Case studies', 'Careers', 'Insights', 'Training', 'Contact'].map((l) => ({ label: l, href: `/${slug(l)}` })),
    },
  ],
  legal: ['Privacy', 'Cookies', 'Terms', 'Training terms', 'Accessibility', 'Sitemap', 'Manage cookies'].map((l) => ({ label: l, href: `/${slug(l)}` })),
  legalLine: 'TechWise Digital Ltd. Registered in England and Wales. Registered office: First floor, Swan Building, 20 Swan Street, Manchester M4 5JW.',
  year: 2026,
  legalName: 'TechWise Digital Ltd',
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
