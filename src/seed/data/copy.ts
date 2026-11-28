/* Short copy for services, platforms and industries, in the brand voice (PRD section 2): plain, confident,
   practical, outcomes before products, UK English, no claim the client has not confirmed. */

/** One line on what each service delivers. Up to 90 characters. */
export const SERVICE_OUTCOMES: Record<string, string> = {
  'user-centred-design': 'Screens and journeys your staff and customers can use without training.',
  'product-management': 'A clear roadmap, a sensible order of work and one person who owns both.',
  'software-development-integrations': 'Software that fits how you work, and systems that pass data to each other.',
  'web-development-support': 'A fast, accessible website that your own team can keep up to date.',
  'mobile-web-apps': 'Apps that put the right task in the right hand, on site or on the move.',
  'ai-automation': 'Hand repetitive work to Copilot, agents and flows, and get your time back.',
  'learning-skills': 'Training that gets your team using the tools you already have.',
  'cloud-infrastructure-support': 'Azure and Microsoft 365 kept patched, monitored and ready to use.',
  'data-platform-support': 'Reports and data pipelines that stay accurate, so you can rely on the numbers.',
  'microsoft-365-support': 'Email, Teams, SharePoint and security looked after, with someone to call.',
  'dynamics-365-support': 'Your CRM and ERP kept running and improving by people who know your setup.',
  'application-support': 'Fixes and small changes to the apps you rely on, without a rewrite.',
}

/** One line on what each platform does for a business. Up to 90 characters. */
export const PLATFORM_OUTCOMES: Record<string, string> = {
  'microsoft-365': 'Email, Teams and files set up so your people can work together from anywhere.',
  'microsoft-copilot': 'AI help inside the tools your team already uses, rolled out with the right controls.',
  sharepoint: 'One place for documents, and an intranet where people can find things.',
  'dynamics-365': 'One view of every customer, from the first enquiry to the latest support call.',
  'business-central': 'Finance, stock and orders in one system, so the numbers agree across the business.',
  'power-platform': 'Apps, automations and reports that fit how your team works, without a long build.',
  'power-apps': 'Replace the spreadsheet and the paper form with an app your team will use.',
  'power-bi': 'Reports and dashboards you can trust, built from the data you already hold.',
  azure: 'Hosting, data and AI services that grow with your business.',
  'azure-devops': 'Planning, code and releases in one place, so changes reach users in a controlled way.',
  dotnet: 'Dependable custom software, built to be maintained for years rather than months.',
}

/** A sentence on how TechWise helps each sector. Up to 120 characters. */
export const INDUSTRY_SUMMARIES: Record<string, string> = {
  'finance-banking': 'Secure, auditable systems and reporting for firms that handle other people’s money.',
  insurance: 'Less rekeying between quotes, policies and claims, and clearer updates for brokers and customers.',
  'legal-professional': 'Documents that are easy to find, share and keep under control.',
  'leisure-hospitality': 'Bookings, rotas and customer apps for busy venues with small teams.',
  retail: 'Stock, orders and customer data that agree across the shop, the website and the back office.',
  manufacturing: 'Orders, stock and shop-floor data joined up, so the office and the factory see the same picture.',
  'energy-utilities': 'Dependable systems and clear reporting for field teams and regulated operations.',
  'public-sector-government': 'Accessible, well-governed tools for organisations that answer to the public.',
  healthcare: 'Tools that save clinical and admin time while keeping patient information protected.',
  education: 'Systems and training for schools, colleges and universities, from staff email to learning tools.',
}
