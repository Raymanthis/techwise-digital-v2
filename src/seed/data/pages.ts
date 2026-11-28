import { refOne, token, type SeedDoc } from '../core'
import { buildHomeLayout } from './home'
import { mediaKey, pageImageSlot } from './media'

type PageDef = { slug: string; title: string; parent?: string }

/**
 * Page shells: title, path, empty layout, published. The home page also carries its block layout. Training and Booking exist only as parents, so that the
 * team training and confirmation pages get their /training/... paths from the page tree.
 */
export const PAGE_DEFS: PageDef[] = [
  { slug: 'home', title: 'Home' },
  { slug: 'about', title: 'About' },
  { slug: 'how-we-work', title: 'How we work' },
  { slug: 'careers', title: 'Careers' },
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
    return {
      key: `page:${def.slug}`,
      data: {
        title: def.title,
        slug: def.slug,
        layout: def.slug === 'home' ? buildHomeLayout() : [],
        ...(slot ? { seo: { image: token('media', mediaKey(slot)) } } : {}),
        provenance: {
          origin: 'new',
          note: def.slug === 'home' ? 'Home page layout, written for the launch site (PRD section 6.1).' : 'Page shell. The content is written in a later phase.',
        },
      },
      refs: def.parent ? { parent: refOne('pages', `page:${def.parent}`) } : undefined,
    }
  })
}
