import 'server-only'

import { cache } from 'react'

import {
  getFooter,
  getHeader,
  getHowWeWork,
  getMegaMenus,
  getPageByPath,
  getPublicFacts,
  getSiteCopy,
  getSwitches,
  listIndustries,
  listPlatforms,
  listServices,
} from '../cms'

/*
 * The CMS reads the chrome and the blocks share, memoised for one request: the header, the footer and three
 * blocks all want the services list, and each would otherwise ask Payload again.
 */
export const siteHeader = cache(getHeader)
export const siteFooter = cache(getFooter)
export const siteFacts = cache(getPublicFacts)
export const siteSwitches = cache(getSwitches)
export const siteCopy = cache(getSiteCopy)
export const siteMegaMenus = cache(getMegaMenus)
export const siteHowWeWork = cache(getHowWeWork)
export const sitePage = cache(getPageByPath)
export const siteServices = cache(() => listServices())
export const sitePlatforms = cache(listPlatforms)
export const siteIndustries = cache(listIndustries)

/** The path part of an internal link (`/contact#book` → `/contact`). Null for external or empty links. */
export function internalPath(href: string | null | undefined): string | null {
  if (!href || !href.startsWith('/') || href.startsWith('//')) return null
  const path = href.split(/[?#]/)[0]
  return path || '/'
}
