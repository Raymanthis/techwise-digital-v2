import type { Metadata } from 'next'

import { getSeoDefaults } from '@/lib/cms'
import { mediaSrc } from '@/lib/cms/media'
import { sitePage } from '@/lib/view/site'

/** Metadata for a training route that draws a Pages doc, as the catch-all does. */
export async function pageMetadata(path: string, extra: Partial<Metadata> = {}): Promise<Metadata> {
  const [page, seo] = await Promise.all([sitePage(path), getSeoDefaults()])
  if (!page) return {}
  const description = page.seo?.description || seo.defaultDescription || undefined
  const image = mediaSrc(page.seo?.image, 'hero') ?? mediaSrc(seo.shareCard?.image, 'hero')
  return {
    title: page.seo?.title ? { absolute: page.seo.title } : page.title,
    ...(description ? { description } : {}),
    alternates: { canonical: path },
    ...(image ? { openGraph: { images: [{ url: image }] } } : {}),
    ...extra,
  }
}
