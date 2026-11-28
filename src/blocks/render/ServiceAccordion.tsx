import { SectionHead } from '@/components/patterns/SectionHead'
import { ActionLink, ButtonLink } from '@/components/ui/Button'
import { AccordionWithMedia, type AccordionItem } from '@/components/ui/interactive'
import { Picture } from '@/components/ui/Picture'
import { toImage, type ImageData } from '@/lib/view/image'
import { fill } from '@/lib/view/copy'
import { siteCopy, siteHeader } from '@/lib/view/site'
import type { Service, ServiceAccordionBlock as ServiceAccordionData } from '@/payload-types'

import { sectionHeading } from './shared'

/**
 * The signature band (ink): square photo left that swaps with the open row, large service titles with square
 * toggles, the open row's outcome and an "Explore" link, the header's call button under the list.
 * A service without a photo keeps the photo before it (the first borrows the next one), so the frame is never
 * empty; with no photos at all the list runs full width.
 */
export async function ServiceAccordionBlock({ block }: { block: ServiceAccordionData }) {
  const services = (block.services ?? []).filter((s): s is Service => typeof s === 'object' && s !== null)
  if (!services.length) return null
  const [header, copy] = await Promise.all([siteHeader(), siteCopy()])

  const own = services.map((s) => toImage(s.image, 'card'))
  const images = own.reduce<(ImageData | null)[]>((acc, img, i) => [...acc, img ?? (i ? acc[i - 1] : null) ?? own.find(Boolean) ?? null], [])

  const items: AccordionItem[] = services.map((s, i) => ({
    title: s.title,
    media: images[i] ? (
      <div className="photo h-full">
        <Picture image={images[i]!} sizes="(min-width: 1024px) 560px, 100vw" />
      </div>
    ) : undefined,
    body: (
      <div className="grid gap-4">
        {s.outcome && <p className="text-[15px] text-on-dark-muted">{s.outcome}</p>}
        {fill(copy.labels?.exploreService, { title: s.title }) && (
          <ActionLink href={`/services/${s.slug}`} className="text-on-dark" data-nav-name={s.title}>
            {fill(copy.labels?.exploreService, { title: s.title })}
          </ActionLink>
        )}
      </div>
    ),
  }))

  const callButton = header.cta?.label && header.cta.href ? <ButtonLink href={header.cta.href}>{header.cta.label}</ButtonLink> : undefined
  const head = sectionHeading(block)
  const headingId = block.id ? `services-${block.id}` : undefined
  return (
    <section className="surface-ink" aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && <SectionHead {...head} id={headingId} className={head.form === 'label' ? 'mb-10' : 'mb-12 lg:mb-16'} />}
        <AccordionWithMedia items={items} footer={callButton} />
      </div>
    </section>
  )
}
