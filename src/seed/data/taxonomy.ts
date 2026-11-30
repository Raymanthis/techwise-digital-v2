import { displayPath } from '../config'
import { refMany, refOne, token, type SeedDoc } from '../core'
import type { Inputs } from '../inputs'
import { INDUSTRY_SUMMARIES, PLATFORM_OUTCOMES, SERVICE_OUTCOMES } from './copy'
import { faqKeys, industryFaqKeys, platformFaqKeys } from './faqs'
import { INDUSTRY_COPY } from './industries-copy'
import { industryImageRef, serviceImageRef } from './media'
import { PLATFORM_COPY } from './platforms-copy'
import { SERVICE_COPY } from './services-copy'

/* Services, platforms and industries. Structure, titles, groups and slugs come from the live-site recon and
   proposed-ia.md; navigation summaries come from the approved style guide. The one-line copy (outcome, summary) is in copy.ts;
   the long copy for each service (signs, deliverables, steps, engagement options, SEO) is in services-copy.ts, for each
   platform in platforms-copy.ts and for each industry in industries-copy.ts. All the FAQs are in faqs.ts. */

type ServiceGroup = 'consulting-delivery' | 'managed-services'
type Need = 'build-new' | 'improve' | 'keep-running' | 'skill-up'

type ServiceDef = {
  slug: string
  title: string
  group: ServiceGroup
  needs: Need[]
  icon: string
  navSummary: string
  /** Platform slugs this service delivers on (2 to 4). */
  platforms: string[]
  /** Industry slugs it genuinely fits (2 to 4). */
  industries: string[]
  /** One line on why those platforms and industries were chosen. */
  reason: string
}

export const SERVICE_DEFS: ServiceDef[] = [
  {
    slug: 'user-centred-design',
    title: 'User-Centred Design',
    group: 'consulting-delivery',
    needs: ['build-new', 'improve'],
    icon: 'pen-tool',
    navSummary: 'Research and design that start from how people actually work',
    platforms: ['power-apps', 'dynamics-365', 'sharepoint'],
    industries: ['healthcare', 'public-sector-government', 'finance-banking', 'retail'],
    reason: 'Design work centres on the staff and customer screens built in these tools, in sectors where usability and access matter most.',
  },
  {
    slug: 'product-management',
    title: 'Product Management',
    group: 'consulting-delivery',
    needs: ['build-new', 'improve'],
    icon: 'briefcase',
    navSummary: 'A clear roadmap and someone who owns it',
    platforms: ['azure-devops', 'power-platform', 'dynamics-365'],
    industries: ['finance-banking', 'manufacturing', 'retail'],
    reason: 'Roadmaps are run in Azure DevOps and delivered on Power Platform or Dynamics 365, for businesses with products to evolve.',
  },
  {
    slug: 'software-development-integrations',
    title: 'Software Development & Integrations',
    group: 'consulting-delivery',
    needs: ['build-new', 'improve'],
    icon: 'code-2',
    navSummary: 'Custom software, and systems that talk to each other',
    platforms: ['dotnet', 'azure', 'azure-devops', 'power-platform'],
    industries: ['finance-banking', 'insurance', 'manufacturing', 'energy-utilities'],
    reason: 'Custom software and integrations on .NET and Azure, for sectors with many systems that must exchange data.',
  },
  {
    slug: 'web-development-support',
    title: 'Web Development & Support',
    group: 'consulting-delivery',
    needs: ['build-new', 'keep-running'],
    icon: 'globe',
    navSummary: 'Fast, accessible websites you can keep up to date',
    platforms: ['azure', 'dotnet', 'sharepoint'],
    industries: ['retail', 'leisure-hospitality', 'education', 'legal-professional'],
    reason: 'Websites hosted on Azure or built on .NET and SharePoint, for sectors that rely on a public site for customers or enquiries.',
  },
  {
    slug: 'mobile-web-apps',
    title: 'Mobile & Web Apps',
    group: 'consulting-delivery',
    needs: ['build-new'],
    icon: 'smartphone',
    navSummary: 'Apps for your team or your customers',
    platforms: ['power-apps', 'azure', 'dotnet'],
    industries: ['retail', 'leisure-hospitality', 'healthcare'],
    reason: 'Field and customer apps built with Power Apps or custom code on Azure, for mobile and on-site workforces.',
  },
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    group: 'consulting-delivery',
    needs: ['improve', 'build-new'],
    icon: 'sparkles',
    navSummary: 'Copilot, agents and flows that take repetitive work away',
    platforms: ['microsoft-copilot', 'power-platform', 'azure', 'microsoft-365'],
    industries: ['finance-banking', 'legal-professional', 'insurance', 'healthcare'],
    reason: 'Copilot, Power Automate flows and Azure AI services, for document-heavy and rules-heavy sectors where repetitive work is common.',
  },
  {
    slug: 'learning-skills',
    title: 'Learning & Skills',
    group: 'consulting-delivery',
    needs: ['skill-up'],
    icon: 'graduation-cap',
    navSummary: 'Adoption and change training so new tools get used',
    platforms: ['microsoft-365', 'microsoft-copilot', 'power-platform'],
    industries: ['education', 'public-sector-government', 'healthcare'],
    reason: 'Training centres on the tools staff use every day, for large workforces that need steady adoption support.',
  },
  {
    slug: 'cloud-infrastructure-support',
    title: 'Cloud & Infrastructure Support',
    group: 'managed-services',
    needs: ['keep-running'],
    icon: 'cloud',
    navSummary: 'Azure and on-site kit, monitored and patched',
    platforms: ['azure', 'microsoft-365'],
    industries: ['manufacturing', 'energy-utilities', 'finance-banking'],
    reason: 'Azure and Microsoft 365 tenants kept patched and monitored, for sectors where downtime is costly.',
  },
  {
    slug: 'data-platform-support',
    title: 'Data Platform Support',
    group: 'managed-services',
    needs: ['keep-running', 'improve'],
    icon: 'database',
    navSummary: 'Reports and pipelines that stay accurate',
    platforms: ['power-bi', 'azure', 'dynamics-365'],
    industries: ['finance-banking', 'retail', 'manufacturing', 'energy-utilities'],
    reason: 'Power BI reports and Azure data pipelines fed by Dynamics 365, for sectors that run on regular reporting.',
  },
  {
    slug: 'microsoft-365-support',
    title: 'Microsoft 365 Support',
    group: 'managed-services',
    needs: ['keep-running'],
    icon: 'mail',
    navSummary: 'Email, Teams, SharePoint and security, looked after',
    platforms: ['microsoft-365', 'sharepoint', 'microsoft-copilot'],
    industries: ['legal-professional', 'education', 'public-sector-government', 'healthcare'],
    reason: 'Day-to-day administration of Microsoft 365, SharePoint and Copilot, for organisations with many users and strict data handling.',
  },
  {
    slug: 'dynamics-365-support',
    title: 'Dynamics 365 Support',
    group: 'managed-services',
    needs: ['keep-running', 'improve'],
    icon: 'users',
    navSummary: 'CRM and ERP help from people who know your setup',
    platforms: ['dynamics-365', 'business-central', 'power-platform'],
    industries: ['manufacturing', 'retail', 'insurance'],
    reason: 'CRM and ERP support across Dynamics 365 and Business Central, for stock-holding and customer-facing businesses.',
  },
  {
    slug: 'application-support',
    title: 'Application Support',
    group: 'managed-services',
    needs: ['keep-running'],
    icon: 'wrench',
    navSummary: 'Fixes and small changes for the apps you rely on',
    platforms: ['dotnet', 'azure', 'power-apps', 'sharepoint'],
    industries: ['finance-banking', 'insurance', 'manufacturing', 'public-sector-government'],
    reason: 'Fixes and small changes to custom .NET, Power Apps and SharePoint applications, in sectors that depend on in-house systems.',
  },
]

type PlatformFamily = 'modern-work' | 'business-applications' | 'cloud-development'

type PlatformDef = {
  slug: string
  title: string
  family: PlatformFamily
  icon: string
  navSummary: string
  parent?: string
  alsoCovers?: string[]
}

export const PLATFORM_DEFS: PlatformDef[] = [
  { slug: 'microsoft-365', title: 'Microsoft 365', family: 'modern-work', icon: 'layout-grid', navSummary: 'Email, Teams and files' },
  { slug: 'microsoft-copilot', title: 'Microsoft Copilot', family: 'modern-work', icon: 'bot', navSummary: 'AI in the tools you use' },
  { slug: 'sharepoint', title: 'SharePoint', family: 'modern-work', icon: 'folder-kanban', navSummary: 'Intranets and documents' },
  { slug: 'dynamics-365', title: 'Dynamics 365', family: 'business-applications', icon: 'handshake', navSummary: 'Sales and customer service (CRM)' },
  { slug: 'business-central', title: 'Business Central', family: 'business-applications', icon: 'calculator', navSummary: 'Finance and operations (ERP)' },
  {
    slug: 'power-platform',
    title: 'Power Platform',
    family: 'business-applications',
    icon: 'workflow',
    navSummary: 'Apps, automation and data',
    alsoCovers: ['Power Automate', 'Copilot Studio'],
  },
  { slug: 'power-apps', title: 'Power Apps', family: 'business-applications', icon: 'app-window', navSummary: 'Replace the spreadsheet', parent: 'power-platform' },
  { slug: 'power-bi', title: 'Power BI', family: 'business-applications', icon: 'chart-column', navSummary: 'Reports people trust', parent: 'power-platform' },
  { slug: 'azure', title: 'Azure', family: 'cloud-development', icon: 'cloud', navSummary: 'Hosting, data and AI services' },
  { slug: 'azure-devops', title: 'Azure DevOps', family: 'cloud-development', icon: 'git-branch', navSummary: 'Plan, build and ship' },
  { slug: 'dotnet', title: 'Microsoft .NET', family: 'cloud-development', icon: 'braces', navSummary: 'Software that lasts' },
]

type IndustryGroup = 'financial-professional' | 'commerce-industry' | 'public-social'

type IndustryDef = { slug: string; title: string; group: IndustryGroup; icon: string }

export const INDUSTRY_DEFS: IndustryDef[] = [
  { slug: 'finance-banking', title: 'Finance & Banking', group: 'financial-professional', icon: 'landmark' },
  { slug: 'insurance', title: 'Insurance', group: 'financial-professional', icon: 'shield-check' },
  { slug: 'legal-professional', title: 'Legal & Professional', group: 'financial-professional', icon: 'scale' },
  { slug: 'leisure-hospitality', title: 'Leisure & Hospitality', group: 'commerce-industry', icon: 'utensils' },
  { slug: 'retail', title: 'Retail', group: 'commerce-industry', icon: 'shopping-bag' },
  { slug: 'manufacturing', title: 'Manufacturing', group: 'commerce-industry', icon: 'factory' },
  { slug: 'energy-utilities', title: 'Energy & Utilities', group: 'commerce-industry', icon: 'zap' },
  { slug: 'public-sector-government', title: 'Public Sector & Government', group: 'public-social', icon: 'building-2' },
  { slug: 'healthcare', title: 'Healthcare', group: 'public-social', icon: 'stethoscope' },
  { slug: 'education', title: 'Education', group: 'public-social', icon: 'school' },
]

/** "Next Js" becomes "Next.js"; "Microsoft" is not a technology and is dropped. */
const TECH_FIXES: Record<string, string> = { 'Next Js': 'Next.js', 'Node Js': 'Node.js', 'Vue Js': 'Vue.js' }

export function technologies(items: string[]): string[] {
  return items.filter((item) => item !== 'Microsoft').map((item) => TECH_FIXES[item] ?? item)
}

/** The platforms and industries a service points at, and the inverse maps used by platforms and industries. */
export function relationMaps() {
  const servicesByPlatform = new Map<string, string[]>()
  const servicesByIndustry = new Map<string, string[]>()
  for (const s of SERVICE_DEFS) {
    for (const p of s.platforms) servicesByPlatform.set(p, [...(servicesByPlatform.get(p) ?? []), s.slug])
    for (const i of s.industries) servicesByIndustry.set(i, [...(servicesByIndustry.get(i) ?? []), s.slug])
  }
  const platformOrder = new Map(PLATFORM_DEFS.map((p, index) => [p.slug, index]))
  const platformsByIndustry = new Map<string, string[]>()
  for (const industry of INDUSTRY_DEFS) {
    const counts = new Map<string, number>()
    for (const s of SERVICE_DEFS.filter((svc) => svc.industries.includes(industry.slug))) {
      for (const p of s.platforms) counts.set(p, (counts.get(p) ?? 0) + 1)
    }
    const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1] || platformOrder.get(a[0])! - platformOrder.get(b[0])!)
    const keep = ranked.filter(([, n]) => n >= 2).slice(0, 4)
    const chosen = keep.length >= 2 ? keep : ranked.slice(0, 2)
    platformsByIndustry.set(industry.slug, chosen.map(([p]) => p))
  }
  return { servicesByPlatform, servicesByIndustry, platformsByIndustry }
}

export function buildTaxonomy(inputs: Inputs): { services: SeedDoc[]; platforms: SeedDoc[]; industries: SeedDoc[] } {
  const provenance = { origin: 'existing', source: displayPath(inputs.taxonomy.file) }
  const techList = technologies(inputs.taxonomy.technologies.items)
  const { servicesByPlatform, servicesByIndustry, platformsByIndustry } = relationMaps()

  const services = SERVICE_DEFS.map<SeedDoc>((s, index) => {
    const copy = SERVICE_COPY[s.slug]
    if (!copy) throw new Error(`services-copy.ts has no copy for the service "${s.slug}"`)
    return {
    key: `service:${s.slug}`,
    data: {
      title: s.title,
      slug: s.slug,
      group: s.group,
      needs: s.needs,
      icon: s.icon,
      outcome: SERVICE_OUTCOMES[s.slug],
      navSummary: s.navSummary,
      order: index + 1,
      isThisYou: copy.isThisYou.map((text) => ({ text })),
      deliverables: copy.deliverables,
      deliverySteps: copy.deliverySteps.map((step) => ({ ...step, durationConfirmed: false })),
      ...(copy.engagementOptions ? { engagementOptions: copy.engagementOptions } : {}),
      ...(['software-development-integrations', 'web-development-support'].includes(s.slug)
        ? { technologies: techList }
        : copy.technologies
          ? { technologies: copy.technologies }
          : {}),
      seo: copy.seo,
      provenance,
    },
    refs: {
      platforms: refMany('platforms', s.platforms.map((p) => `platform:${p}`)),
      industries: refMany('industries', s.industries.map((i) => `industry:${i}`)),
      faqs: refMany('faqs', faqKeys(s.slug)),
      ...(serviceImageRef(s.slug) ? { image: serviceImageRef(s.slug)! } : {}),
    },
    }
  })

  const platforms = PLATFORM_DEFS.map<SeedDoc>((p, index) => {
    const copy = PLATFORM_COPY[p.slug]
    if (!copy) throw new Error(`platforms-copy.ts has no copy for the platform "${p.slug}"`)
    return {
      key: `platform:${p.slug}`,
      data: {
        title: p.title,
        slug: p.slug,
        family: p.family,
        icon: p.icon,
        outcome: PLATFORM_OUTCOMES[p.slug],
        navSummary: p.navSummary,
        order: index + 1,
        uses: copy.uses,
        whatWeDo: copy.whatWeDo.map(({ service, ...row }) => ({ ...row, service: token('services', `service:${service}`) })),
        whereToStart: copy.whereToStart,
        ...(p.alsoCovers ? { alsoCovers: p.alsoCovers } : {}),
        seo: copy.seo,
        provenance,
      },
      refs: {
        ...(p.parent ? { parent: refOne('platforms', `platform:${p.parent}`) } : {}),
        services: refMany('services', (servicesByPlatform.get(p.slug) ?? []).map((s) => `service:${s}`)),
        faqs: refMany('faqs', platformFaqKeys(p.slug)),
        ...(copy.courses.length ? { courses: refMany('courses', copy.courses.map((c) => `course:${c}`)) } : {}),
        ...(copy.articles.length ? { articles: refMany('articles', copy.articles.map((a) => `article:${a}`)) } : {}),
      },
    }
  })

  const industries = INDUSTRY_DEFS.map<SeedDoc>((i, index) => {
    const copy = INDUSTRY_COPY[i.slug]
    if (!copy) throw new Error(`industries-copy.ts has no copy for the industry "${i.slug}"`)
    return {
      key: `industry:${i.slug}`,
      data: {
        title: i.title,
        slug: i.slug,
        group: i.group,
        summary: INDUSTRY_SUMMARIES[i.slug],
        icon: i.icon,
        order: index + 1,
        challenges: copy.challenges,
        scenarios: copy.scenarios,
        compliance: copy.compliance.map((c) => ({ ...c, requiresClientReview: true })),
        seo: copy.seo,
        provenance,
      },
      refs: {
        services: refMany('services', (servicesByIndustry.get(i.slug) ?? []).map((s) => `service:${s}`)),
        platforms: refMany('platforms', (platformsByIndustry.get(i.slug) ?? []).map((p) => `platform:${p}`)),
        faqs: refMany('faqs', industryFaqKeys(i.slug)),
        ...(industryImageRef(i.slug) ? { image: industryImageRef(i.slug)! } : {}),
      },
    }
  })

  return { services, platforms, industries }
}
