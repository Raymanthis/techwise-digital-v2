import 'server-only'

import type { Media } from '@/payload-types'
import { toImage, type ImageData } from '@/lib/view/image'
import { internalPath, sitePage } from '@/lib/view/site'

/** The page a block sits on, for blocks that name it (the opener's breadcrumb). */
export type BlockPage = { title: string; path: string }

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

/**
 * How a block's opening reads: eyebrow + heading (the reference's pattern) when there is a heading; the eyebrow
 * alone set as the heading when there is not (the reference's services band). Null when the block has neither.
 */
export function sectionHeading(block: { eyebrow?: string | null; heading?: string | null }): { form: 'title' | 'label'; heading: string; eyebrow?: string } | null {
  if (block.heading) return { form: 'title', heading: block.heading, ...(block.eyebrow ? { eyebrow: block.eyebrow } : {}) }
  if (block.eyebrow) return { form: 'label', heading: block.eyebrow }
  return null
}
