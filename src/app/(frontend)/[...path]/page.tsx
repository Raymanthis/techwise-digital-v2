import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/blocks/render'
import { getSeoDefaults } from '@/lib/cms'
import { mediaSrc } from '@/lib/cms/media'
import { sitePage } from '@/lib/view/site'

type Props = { params: Promise<{ path: string[] }> }

const toPath = (segments: string[]) => `/${segments.map(decodeURIComponent).join('/')}`

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = toPath((await params).path)
  const [page, seo] = await Promise.all([sitePage(path), getSeoDefaults()])
  if (!page) return {}
  const description = page.seo?.description || seo.defaultDescription || undefined
  const image = mediaSrc(page.seo?.image, 'hero') ?? mediaSrc(seo.shareCard?.image, 'hero')
  return {
    title: page.seo?.title ? { absolute: page.seo.title } : page.title,
    ...(description ? { description } : {}),
    alternates: { canonical: path },
    ...(image ? { openGraph: { images: [{ url: image }] } } : {}),
  }
}

/**
 * Any Pages doc without a route of its own (About, How we work, Careers, Contact, Training, the legal pages, …): its
 * blocks, with the surfaces following the page rhythm. A path with no page, or a page with no blocks yet, is a 404.
 */
export default async function CmsPage({ params }: Props) {
  const path = toPath((await params).path)
  const page = await sitePage(path)
  if (!page?.layout?.length) notFound()
  return <RenderBlocks blocks={page.layout} page={{ title: page.title, path: page.path ?? path }} rhythm="auto" />
}
