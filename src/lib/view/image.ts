import 'server-only'

import type { Media } from '../../payload-types'
import { isMedia, mediaAlt, mediaDimensions, mediaSrc, mediaSrcSet, type MediaSize } from '../cms/media'

/** What the front end needs to draw one image. Plain data, so it can cross into client components. */
export type ImageData = {
  src: string
  srcSet?: string
  alt: string
  width?: number
  height?: number
  /** Focal point in per cent, for `object-position`. */
  focal?: { x: number; y: number }
}

/** A populated media document as plain image data, or null when there is no media (the slot is then left out). */
export function toImage(doc: number | Media | null | undefined, size: MediaSize = 'card'): ImageData | null {
  if (!isMedia(doc)) return null
  const src = mediaSrc(doc, size)
  if (!src) return null
  const srcSet = mediaSrcSet(doc)
  const dims = mediaDimensions(doc)
  const focal = typeof doc.focalX === 'number' && typeof doc.focalY === 'number' ? { x: doc.focalX, y: doc.focalY } : undefined
  return {
    src,
    alt: mediaAlt(doc) ?? '',
    ...(srcSet ? { srcSet } : {}),
    ...(dims ? { width: dims.width, height: dims.height } : {}),
    ...(focal ? { focal } : {}),
  }
}
