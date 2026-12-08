import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/blocks/render'
import { sitePage } from '@/lib/view/site'

import { pageMetadata } from '../_components/pageMetadata'

const PATH = '/training/teams'

export const generateMetadata = (): Promise<Metadata> => pageMetadata(PATH)

/** Team and private training (PRD §6.7): the Pages doc at /training/teams, drawn like any other Pages doc. */
export default async function TeamTrainingPage() {
  const page = await sitePage(PATH)
  if (!page?.layout?.length) notFound()
  return <RenderBlocks blocks={page.layout} page={{ title: page.title, path: PATH }} rhythm="auto" />
}
