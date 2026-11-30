import { Breadcrumb } from '@/components/page/Breadcrumb'
import { PageHeader, type PageHeaderJump } from '@/components/page/PageHeader'
import { PhotoHero, type HeroCorner } from '@/components/patterns/PhotoHero'
import { getNextSessions } from '@/lib/cms'
import { dayMonth } from '@/lib/view/format'
import { fill, label } from '@/lib/view/copy'
import { toImage } from '@/lib/view/image'
import { OPTIONS } from '@/lib/view/options'
import { siteCopy, siteIndustries, sitePlatforms, siteServices } from '@/lib/view/site'
import type { HeroBlock as HeroBlockData } from '@/payload-types'

import { cta, imageOfLinkedPage, type BlockPage } from './shared'

/**
 * Hero. `photo` (Home): the style guide's first screen; the corner card is the next course (its own image, or the
 * Training page's photo), no session → no card. `plain` and `split` (inner pages and hubs): the shared ink opener
 * (PH) with the page's breadcrumb — `split` adds the block's photo; `jump` lists the hub's groups with counts.
 */
export async function HeroBlock({ block, page }: { block: HeroBlockData; page?: BlockPage }) {
  if (block.variant === 'plain' || block.variant === 'split') return <InnerHero block={block} page={page} />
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

async function InnerHero({ block, page }: { block: HeroBlockData; page?: BlockPage }) {
  const copy = await siteCopy()
  const jump = await jumpList(block.jump, copy.hubs ?? {})
  const actions = [cta(block.primaryCta), cta(block.secondaryCta)].filter((a): a is { label: string; href: string } => Boolean(a))
  return (
    <PageHeader
      breadcrumb={page ? <Breadcrumb current={page.title} path={page.path} /> : undefined}
      eyebrow={block.eyebrow}
      title={block.heading}
      lead={block.lead}
      actions={actions.map((a, i) => ({ ...a, variant: i ? 'ghost' : 'primary' }))}
      media={block.variant === 'split' ? toImage(block.image, 'hero') : null}
      jump={jump}
      jumpLabel={label(copy.hubs?.jumpLabel)}
    />
  )
}

/** The hub's groups as jump links (`#<group value>`), each with its count; groups with nothing in them are left out. */
async function jumpList(kind: HeroBlockData['jump'], hubs: { countServices?: string | null; countPlatforms?: string | null; countIndustries?: string | null }): Promise<PageHeaderJump[]> {
  const rows = async (): Promise<{ options: { value: string; label: string }[]; values: (string | null | undefined)[]; count?: string | null }> => {
    if (kind === 'serviceGroups') return { options: OPTIONS.serviceGroup, values: (await siteServices()).map((s) => s.group), count: hubs.countServices }
    if (kind === 'platformFamilies') return { options: OPTIONS.platformFamily, values: (await sitePlatforms()).map((p) => p.family), count: hubs.countPlatforms }
    if (kind === 'industryGroups') return { options: OPTIONS.industryGroup, values: (await siteIndustries()).map((i) => i.group), count: hubs.countIndustries }
    return { options: [], values: [] }
  }
  const { options, values, count } = await rows()
  return options.flatMap((o) => {
    const n = values.filter((v) => v === o.value).length
    if (!n) return []
    const c = fill(count, { n })
    return [{ label: o.label, href: `#${o.value}`, ...(c ? { count: c } : {}) }]
  })
}
