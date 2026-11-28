import { PhotoHero, type HeroCorner } from '@/components/patterns/PhotoHero'
import { getNextSessions } from '@/lib/cms'
import { dayMonth } from '@/lib/view/format'
import { fill } from '@/lib/view/copy'
import { toImage } from '@/lib/view/image'
import { siteCopy } from '@/lib/view/site'
import type { HeroBlock as HeroBlockData } from '@/payload-types'

import { cta, imageOfLinkedPage } from './shared'

/**
 * Hero (photo variant): the style guide's first screen. The corner card is the next course: its own image, or the
 * Training page's photo when the course has none; no session → no card.
 */
export async function HeroBlock({ block }: { block: HeroBlockData }) {
  const [[next], copy] = await Promise.all([getNextSessions(1), siteCopy()])
  let corner: HeroCorner | null = null
  const caption = next ? fill(copy.labels?.nextCourse, { date: dayMonth(next.startsAt) }) : undefined
  if (next && caption) {
    const href = `/training/${next.course.slug}`
    const image = toImage(next.course.image, 'thumb') ?? (await imageOfLinkedPage('/training', 'card'))
    corner = { href, caption, label: next.course.title, image }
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
