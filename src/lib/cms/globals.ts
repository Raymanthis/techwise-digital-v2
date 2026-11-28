import 'server-only'

import type { FactSheet, Footer, Header, HowWeWork, SeoDefault, SiteCopy, Switch } from '../../payload-types'
import { getCms } from './client'
import { publicFacts, type PublicFacts } from './facts'
import { readOptions } from './mode'

/** The raw fact sheet. Pages should normally use `getPublicFacts`, which applies the live-mode rules. */
export async function getFactSheet(): Promise<FactSheet> {
  const payload = await getCms()
  return payload.findGlobal({ slug: 'fact-sheet', depth: 0, ...readOptions() })
}

/** The fact sheet flattened to values, with sample facts left out on the live site. */
export async function getPublicFacts(): Promise<PublicFacts> {
  return publicFacts(await getFactSheet())
}

/** The header, with the featured images of the drop-downs populated. */
export async function getHeader(): Promise<Header> {
  const payload = await getCms()
  return payload.findGlobal({ slug: 'header', depth: 1, ...readOptions() })
}

export async function getFooter(): Promise<Footer> {
  const payload = await getCms()
  return payload.findGlobal({ slug: 'footer', depth: 0, ...readOptions() })
}

export async function getHowWeWork(): Promise<HowWeWork> {
  const payload = await getCms()
  return payload.findGlobal({ slug: 'how-we-work', depth: 0, ...readOptions() })
}

export async function getSwitches(): Promise<Switch> {
  const payload = await getCms()
  return payload.findGlobal({ slug: 'switches', depth: 0, ...readOptions() })
}

export async function getSeoDefaults(): Promise<SeoDefault> {
  const payload = await getCms()
  return payload.findGlobal({ slug: 'seo-defaults', depth: 1, ...readOptions() })
}

/** The words the site's built-in parts use: cookie notice, newsletter, 404, loaders, card labels. */
export async function getSiteCopy(): Promise<SiteCopy> {
  const payload = await getCms()
  return payload.findGlobal({ slug: 'site-copy', depth: 0, ...readOptions() })
}
