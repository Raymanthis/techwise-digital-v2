import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/blocks/render'
import { mediaSrc } from '@/lib/cms/media'
import { sitePage } from '@/lib/view/site'

export async function generateMetadata(): Promise<Metadata> {
  const page = await sitePage('/')
  if (!page) return {}
  const image = mediaSrc(page.seo?.image, 'hero')
  return {
    // The home page carries the site name alone, not "Home | Site".
    ...(page.seo?.title ? { title: { absolute: page.seo.title } } : {}),
    ...(page.seo?.description ? { description: page.seo.description } : {}),
    ...(image ? { openGraph: { images: [{ url: image }] } } : {}),
  }
}

export default async function HomePage() {
  const page = await sitePage('/')
  if (!page) notFound()
  return <RenderBlocks blocks={page.layout} />
}
