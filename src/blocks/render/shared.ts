import 'server-only'

import type { Media } from '@/payload-types'
import { toImage, type ImageData } from '@/lib/view/image'
import { internalPath, sitePage } from '@/lib/view/site'

/** A CMS button group as a link, or null when either half is missing (the button is then left out). */
export function cta(group: { label?: string | null; href?: string | null } | null | undefined): { label: string; href: string } | null {
  return group?.label && group.href ? { label: group.label, href: group.href } : null
}

/**
 * A photo for a band that has none of its own: the share image of the page its button leads to (the CTA to
 * `/contact` borrows the Contact page's photo). Editors change it where they already manage that page's image.
 */
export async function imageOfLinkedPage(href: string | null | undefined, size: 'card' | 'hero' = 'hero'): Promise<ImageData | null> {
  const path = internalPath(href)
  if (!path) return null
  const page = await sitePage(path)
  return toImage(page?.seo?.image as number | Media | null | undefined, size)
}
