import 'server-only'

import type { Media } from '../../payload-types'

export type MediaSize = 'thumb' | 'card' | 'hero' | 'original'

/** A populated media document. An unpopulated id (a number) or an empty slot is not usable. */
export function isMedia(value: unknown): value is Media {
  return Boolean(value) && typeof value === 'object' && typeof (value as Media).id === 'number'
}

/**
 * The URL of an image at the size asked for. Falls back to the original when a size was not generated
 * (a small upload). Returns null when there is no media at all: callers must leave the slot out, never
 * show a stand-in.
 */
export function mediaSrc(doc: number | Media | null | undefined, size: MediaSize): string | null {
  if (!isMedia(doc)) return null
  if (size !== 'original') {
    const sized = doc.sizes?.[size]?.url
    if (sized) return sized
  }
  return doc.url ?? null
}

/** A `srcset` value from the generated sizes, widest last. Null when there are none. */
export function mediaSrcSet(doc: number | Media | null | undefined): string | null {
  if (!isMedia(doc) || !doc.sizes) return null
  const parts: { url: string; width: number }[] = []
  for (const size of Object.values(doc.sizes)) {
    if (size?.url && typeof size.width === 'number') parts.push({ url: size.url, width: size.width })
  }
  if (parts.length === 0) return null
  return parts
    .sort((a, b) => a.width - b.width)
    .map((p) => `${p.url} ${p.width}w`)
    .join(', ')
}

/** The alt text exactly as the editor wrote it. Null when there is no media. */
export function mediaAlt(doc: number | Media | null | undefined): string | null {
  return isMedia(doc) ? doc.alt : null
}

/** Intrinsic size, for the width and height attributes that stop layout shift. */
export function mediaDimensions(doc: number | Media | null | undefined): { width: number; height: number } | null {
  if (!isMedia(doc) || typeof doc.width !== 'number' || typeof doc.height !== 'number') return null
  return { width: doc.width, height: doc.height }
}
