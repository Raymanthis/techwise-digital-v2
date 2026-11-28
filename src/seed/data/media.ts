import fs from 'fs'
import path from 'path'

import { stockImageDir } from '../config'
import { refOne, type Ref, type SeedDoc } from '../core'
import { sha256 } from '../hash'
import type { Inputs } from '../inputs'

/* Stock photos from public/images/styleguide, and where each one is used. Photos the plan does not name for a
   record are left off: no stand-ins. */

export const mediaKey = (slot: string) => `media:${slot}`
const mediaRef = (slot: string): Ref => refOne('media', mediaKey(slot))

/** Service slug to the photo slot used for it. */
export const SERVICE_IMAGES: Record<string, string> = {
  'user-centred-design': 'workshop',
  'product-management': 'team-meeting',
  'software-development-integrations': 'hero-alt',
  'mobile-web-apps': 'mobile',
  'learning-skills': 'training',
  'cloud-infrastructure-support': 'cloud',
  'data-platform-support': 'dashboard',
  'application-support': 'engineer',
}

/** Industry slug to photo slot. */
export const INDUSTRY_IMAGES: Record<string, string> = {
  'finance-banking': 'dashboard',
  manufacturing: 'engineer',
  education: 'instructor',
}

/** Page path to the photo used as its share image. */
export const PAGE_IMAGES: Record<string, string> = {
  '/': 'hero',
  '/about': 'team-meeting',
  '/how-we-work': 'workshop',
  '/careers': 'hero-alt',
  '/contact': 'manchester',
  '/training': 'instructor',
  '/training/teams': 'workshop',
}

/**
 * The first four team members, in order, get the four portraits. The stock portraits are matched to the names
 * (two women, two men) so a name never sits under a photo of someone of the other gender.
 */
export const TEAM_PORTRAITS: Record<string, string> = {
  'Marcus Thornber': 'portrait-2',
  'Ayesha Karim': 'portrait-1',
  'Tomasz Kowal': 'portrait-4',
  'Ngozi Adeyemi': 'portrait-3',
}

export const serviceImageRef = (slug: string): Ref | undefined => (SERVICE_IMAGES[slug] ? mediaRef(SERVICE_IMAGES[slug]) : undefined)
export const industryImageRef = (slug: string): Ref | undefined => (INDUSTRY_IMAGES[slug] ? mediaRef(INDUSTRY_IMAGES[slug]) : undefined)
export const portraitRef = (name: string): Ref | undefined => (TEAM_PORTRAITS[name] ? mediaRef(TEAM_PORTRAITS[name]) : undefined)
export const pageImageSlot = (pagePath: string): string | undefined => PAGE_IMAGES[pagePath]

export function buildMedia(inputs: Inputs): SeedDoc[] {
  return inputs.credits.map((credit) => {
    const filename = path.basename(credit.file)
    const filePath = path.join(stockImageDir, filename)
    if (!fs.existsSync(filePath)) throw new Error(`${filePath}: image file listed in credits.json is missing`)
    return {
      key: mediaKey(credit.slot),
      data: {
        alt: credit.alt,
        credit: `${credit.author} on ${credit.source}`,
        licence: credit.licence,
        sourceUrl: credit.pageUrl,
        isSample: true,
      },
      filePath,
      hashExtra: { file: sha256(fs.readFileSync(filePath)) },
      adopt: { field: 'filename', value: filename },
    }
  })
}
