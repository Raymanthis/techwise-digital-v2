import { PhotoHero, type HeroCorner } from '@/components/patterns/PhotoHero'
import { getNextSessions } from '@/lib/cms'
import { dayMonth } from '@/lib/view/format'
import { toImage } from '@/lib/view/image'
import type { HeroBlock as HeroBlockData } from '@/payload-types'

import { cta, imageOfLinkedPage } from './shared'

/**
 * Hero (photo variant): the style guide's first screen. The corner card is the next course: its own image, or the
 * Training page's photo when the course has none; no session → no card.
 */
export async function HeroBlock({ block }: { block: HeroBlockData }) {
  const [next] = await getNextSessions(1)
  let corner: HeroCorner | null = null
  if (next) {
    const href = `/training/${next.course.slug}`
    const image = toImage(next.course.image, 'thumb') ?? (await imageOfLinkedPage('/training', 'card'))
    corner = { href, caption: `Next course · ${dayMonth(next.startsAt)}`, label: next.course.title, image }
  }
  return (
    <PhotoHero
      image={toImage(block.image, 'hero')}
      heading={block.heading}
      lead={block.lead}
      eyebrow={block.eyebrow}
      primary={cta(block.primaryCta)}
      secondary={cta(block.secondaryCta)}
      corner={corner}
    />
  )
}
