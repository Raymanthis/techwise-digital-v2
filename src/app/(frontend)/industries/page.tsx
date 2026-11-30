import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/blocks/render'
import { getSeoDefaults } from '@/lib/cms'
import { mediaSrc } from '@/lib/cms/media'
import { sitePage } from '@/lib/view/site'

const PATH = '/industries'

export async function generateMetadata(): Promise<Metadata> {
  const [page, seo] = await Promise.all([sitePage(PATH), getSeoDefaults()])
  if (!page) return {}
  const description = page.seo?.description || seo.defaultDescription || undefined
  const image = mediaSrc(page.seo?.image, 'hero') ?? mediaSrc(seo.shareCard?.image, 'hero')
  return {
    // A written SEO title already carries the site name; the page title alone takes the site's template.
    title: page.seo?.title ? { absolute: page.seo.title } : page.title,
    ...(description ? { description } : {}),
    alternates: { canonical: PATH },
    ...(image ? { openGraph: { images: [{ url: image }] } } : {}),
  }
}

/** The industries hub: a Pages doc whose blocks the editors arrange; surfaces follow the page rhythm. */
export default async function Hub() {
  const page = await sitePage(PATH)
  if (!page) notFound()
  return <RenderBlocks blocks={page.layout} page={{ title: page.title, path: page.path ?? PATH }} rhythm="auto" />
}
