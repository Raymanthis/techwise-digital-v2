import { headers } from 'next/headers'
import type { ReactNode } from 'react'

import { CookieConsent } from '@/components/chrome/CookieConsent'
import { Footer, type FooterData } from '@/components/chrome/Footer'
import { Header, type HeaderData, type MegaData, type NavItem } from '@/components/chrome/Header'
import { FirstLoad, NavProgress } from '@/components/chrome/Loaders'
import { RevealObserver } from '@/components/chrome/Reveal'
import type { MegaMenu, PublicFacts } from '@/lib/cms'
import type { Footer as FooterGlobal, Header as HeaderGlobal, SiteCopy } from '@/payload-types'
import { cookieCopy, newsletterCopy } from '@/lib/view/chrome-copy'
import { label } from '@/lib/view/copy'
import { toImage } from '@/lib/view/image'
import { siteCopy, siteFacts, siteFooter, siteHeader, siteIndustries, siteMegaMenus, sitePage, sitePlatforms, siteServices, siteSwitches } from '@/lib/view/site'

/** Crawlers and link-preview fetchers never get the first-load screen in the HTML at all. */
const BOT_UA = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|whatsapp|telegram|lighthouse|pagespeed|headlesschrome|preview/i

const linkedinOf = (facts: PublicFacts) => facts.socials?.find((s) => s.network.toLowerCase() === 'linkedin')?.href

function toMega(menu: MegaMenu): MegaData {
  const featured = menu.featured
  return {
    introTitle: menu.introTitle,
    ...(menu.introLine ? { introLine: menu.introLine } : {}),
    hubLabel: menu.hubLabel,
    hubHref: menu.hubHref,
    columns: menu.columns.map((c) => ({
      title: c.title,
      links: c.links.map((l) => ({ label: l.label, href: l.href, ...(l.summary ? { summary: l.summary } : {}) })),
    })),
    featured: featured
      ? { ...(featured.eyebrow ? { eyebrow: featured.eyebrow } : {}), title: featured.title, href: featured.href, image: toImage(featured.image, 'card') }
      : null,
    action: menu.actionLabel && menu.actionHref ? { label: menu.actionLabel, href: menu.actionHref } : null,
  }
}

async function headerData(header: HeaderGlobal, megas: MegaMenu[], facts: PublicFacts, copy: SiteCopy): Promise<HeaderData> {
  const searchPage = await sitePage('/search')
  const nav: NavItem[] = (header.nav ?? []).map((item) => {
    const kind = item.megaKind && item.megaKind !== 'none' ? item.megaKind : null
    const menu = kind ? megas.find((m) => m.kind === kind && m.label === item.label) : undefined
    return { label: item.label, href: item.href, ...(menu ? { mega: toMega(menu) } : {}) }
  })
  const u = header.utility
  const notice = u?.notice?.text
    ? { text: u.notice.text, ...(u.notice.linkLabel ? { linkLabel: u.notice.linkLabel } : {}), ...(u.notice.href ? { href: u.notice.href } : {}) }
    : undefined
  const linkedin = u?.showLinkedIn !== false ? linkedinOf(facts) : undefined
  return {
    utility: {
      ...(u?.showPhone !== false && facts.phoneMain ? { phone: facts.phoneMain } : {}),
      ...(u?.showEmail !== false && facts.emailEnquiries ? { email: facts.emailEnquiries } : {}),
      ...(notice ? { notice } : {}),
      ...(linkedin ? { linkedin } : {}),
    },
    nav,
    ...(header.cta?.label && header.cta.href ? { cta: { label: header.cta.label, href: header.cta.href } } : {}),
    ...(searchPage ? { search: { href: '/search', label: searchPage.title } } : {}),
    labels: {
      ...(label(copy.labels?.homeLink) ? { home: copy.labels!.homeLink! } : {}),
      ...(label(copy.labels?.openMenu) ? { openMenu: copy.labels!.openMenu! } : {}),
      ...(label(copy.labels?.closeMenu) ? { closeMenu: copy.labels!.closeMenu! } : {}),
      ...(label(copy.labels?.menu) ? { menu: copy.labels!.menu! } : {}),
    },
  }
}

async function footerData(footer: FooterGlobal, facts: PublicFacts, copy: SiteCopy): Promise<FooterData> {
  const columns: FooterData['columns'] = []
  for (const column of footer.columns ?? []) {
    const limit = column.limit ?? undefined
    let links: { label: string; href: string }[] = []
    if (column.source === 'services') links = (await siteServices()).map((s) => ({ label: s.title, href: `/services/${s.slug}` }))
    else if (column.source === 'platforms') links = (await sitePlatforms()).map((p) => ({ label: p.title, href: `/platforms/${p.slug}` }))
    else if (column.source === 'industries') links = (await siteIndustries()).map((i) => ({ label: i.title, href: `/industries/${i.slug}` }))
    else links = (column.links ?? []).map((l) => ({ label: l.label, href: l.href }))
    links = links.slice(0, limit)
    if (links.length) columns.push({ title: column.title, links })
  }
  return {
    ...(footer.newsletter?.heading
      ? { newsletter: { heading: footer.newsletter.heading, form: newsletterCopy(copy), ...(footer.newsletter.eyebrow ? { eyebrow: footer.newsletter.eyebrow } : {}) } }
      : {}),
    ...(label(copy.labels?.homeLink) ? { homeLabel: copy.labels!.homeLink! } : {}),
    ...(facts.workingLine ? { positioning: facts.workingLine } : {}),
    ...(facts.tradingAddress ? { address: facts.tradingAddress } : {}),
    ...(facts.phoneMain ? { phone: facts.phoneMain } : {}),
    ...(facts.emailEnquiries ? { email: facts.emailEnquiries } : {}),
    ...(facts.socials ? { socials: facts.socials.map((s) => ({ network: s.network, href: s.href })) } : {}),
    columns,
    legal: (footer.legalLinks ?? []).map((l) => ({ label: l.label, href: l.href })),
    ...(facts.legalLine ? { legalLine: facts.legalLine } : {}),
    year: new Date().getFullYear(),
    ...(facts.registeredName ? { legalName: facts.registeredName } : {}),
  }
}

/**
 * Everything around a public page: skip link, header (with the mega menus), the `<main>` landmark, footer,
 * cookie notice, first-load screen and the navigation loader. All words and links come from the CMS.
 */
export async function SiteChrome({ children }: { children: ReactNode }) {
  const [header, megas, facts, footer, switches, copy, requestHeaders] = await Promise.all([
    siteHeader(),
    siteMegaMenus(),
    siteFacts(),
    siteFooter(),
    siteSwitches(),
    siteCopy(),
    headers(),
  ])
  const [headerProps, footerProps] = await Promise.all([headerData(header, megas, facts, copy), footerData(footer, facts, copy)])
  const isBot = BOT_UA.test(requestHeaders.get('user-agent') ?? '')

  return (
    <>
      {label(copy.labels?.skipToContent) && (
        <a href="#main" className="skip-link">
          {copy.labels!.skipToContent}
        </a>
      )}
      <Header data={headerProps} />
      <div className="header-spacer" aria-hidden />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer data={footerProps} />
      <CookieConsent copy={cookieCopy(copy)} />
      {switches.firstLoadScreen && !isBot && <FirstLoad skipLabel={label(copy.loaders?.skip)} />}
      <NavProgress label={label(copy.loaders?.loading)} />
      <RevealObserver />
    </>
  )
}
