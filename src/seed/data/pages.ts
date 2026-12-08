import { refOne, token, type SeedDoc } from '../core'
import { buildHomeLayout } from './home'
import { buildHubLayout, HUB_SEO, isHubSlug } from './hubs'
import { PAGE_LAYOUTS } from './layouts'
import { UTILITY_PROVENANCE } from './layouts/utility'
import { mediaKey, pageImageSlot } from './media'

type PageDef = { slug: string; title: string; parent?: string }

/**
 * Page shells: title, path, empty layout, published. The home page and the three hubs (Services, Platforms, Industries)
 * also carry their block layouts. Training and Booking exist only as parents, so that the
 * team training and confirmation pages get their /training/... paths from the page tree.
 */
export const PAGE_DEFS: PageDef[] = [
  { slug: 'home', title: 'Home' },
  { slug: 'services', title: 'Services' },
  { slug: 'platforms', title: 'Platforms' },
  { slug: 'industries', title: 'Industries' },
  { slug: 'about', title: 'About' },
  { slug: 'how-we-work', title: 'How we work' },
  { slug: 'careers', title: 'Careers' },
  { slug: 'team', title: 'Our team' },
  { slug: 'case-studies', title: 'Case studies' },
  { slug: 'insights', title: 'Insights' },
  { slug: 'contact', title: 'Contact' },
  { slug: 'training', title: 'Training' },
  { slug: 'teams', title: 'Team training', parent: 'training' },
  { slug: 'booking', title: 'Booking', parent: 'training' },
  { slug: 'confirmed', title: 'Booking confirmed', parent: 'booking' },
  { slug: 'privacy', title: 'Privacy policy' },
  { slug: 'cookies', title: 'Cookie policy' },
  { slug: 'terms', title: 'Terms' },
  { slug: 'training-terms', title: 'Training terms' },
  { slug: 'accessibility', title: 'Accessibility statement' },
  { slug: 'sitemap', title: 'Sitemap' },
  { slug: 'search', title: 'Search' },
]

export function pagePath(def: PageDef): string {
  if (def.slug === 'home' && !def.parent) return '/'
  const parts = [def.slug]
  let parent = def.parent
  while (parent) {
    const next = PAGE_DEFS.find((p) => p.slug === parent)!
    parts.unshift(next.slug)
    parent = next.parent
  }
  return `/${parts.join('/')}`
}

export function buildPages(): SeedDoc[] {
  return PAGE_DEFS.map((def) => {
    const slot = pageImageSlot(pagePath(def))
    const hub = !def.parent && isHubSlug(def.slug) ? def.slug : null
    const seo = { ...(hub ? HUB_SEO[hub] : {}), ...(slot ? { image: token('media', mediaKey(slot)) } : {}) }
    return {
      key: `page:${def.slug}`,
      data: {
        title: def.title,
        slug: def.slug,
        layout: def.slug === 'home' ? buildHomeLayout() : hub ? buildHubLayout(hub) : (PAGE_LAYOUTS[def.slug]?.() ?? []),
        ...(Object.keys(seo).length ? { seo } : {}),
        provenance: {
          origin: 'new',
          note: UTILITY_PROVENANCE[def.slug] ? UTILITY_PROVENANCE[def.slug] : def.slug === 'home' ? 'Home page layout, written for the launch site (PRD section 6.1).' : hub ? 'Hub page layout and copy, written for the launch site (inner-pages plan, sections 1 to 3).' : PAGE_LAYOUTS[def.slug] ? 'Page layout and copy, written for the launch site (Phase 3 company, training and utility pages).' : 'Page shell. The content is written in a later phase.',
        },
      },
      refs: def.parent ? { parent: refOne('pages', `page:${def.parent}`) } : undefined,
    }
  })
}
