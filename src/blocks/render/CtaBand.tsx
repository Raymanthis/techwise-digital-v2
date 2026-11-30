import { ButtonLink } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import { Eyebrow } from '@/components/ui/Tag'
import { toImage } from '@/lib/view/image'
import type { CtaBandBlock as CtaBandData } from '@/payload-types'

import { cta } from './shared'

/**
 * Closing call to action over the block's full-bleed photo with the hero scrim: optional eyebrow, heading, one
 * line, primary + ghost buttons. Without a photo the band is drawn on paper — never ink, which would run into the
 * ink footer. `surface` lets a record page put the photo-less band on white when its neighbour is paper.
 */
export function CtaBandBlock({ block, surface = 'paper' }: { block: CtaBandData; surface?: 'paper' | 'white' }) {
  const primary = cta(block.primaryCta)
  const secondary = cta(block.secondaryCta)
  if (!block.heading && !primary) return null
  const image = toImage(block.image, 'hero')
  const headingId = block.id ? `cta-${block.id}` : undefined
  const buttons = (primary || secondary) && (
    <div className="mt-10 flex flex-wrap gap-3">
      {primary && <ButtonLink href={primary.href}>{primary.label}</ButtonLink>}
      {secondary && (
        <ButtonLink href={secondary.href} variant={image ? 'ghost' : 'outline'}>
          {secondary.label}
        </ButtonLink>
      )}
    </div>
  )

  // Without a photo there is nothing to fill the right half, so the band splits: the heading on the left, the line
  // and the buttons on the right, both resting on the same baseline.
  if (!image) {
    return (
      <section className={`surface-${surface} border-b hairline`} aria-labelledby={block.heading ? headingId : undefined}>
        <div className="wrap py-[clamp(5rem,3.5rem+6vw,9rem)] grid gap-8 lg:grid-cols-12 lg:gap-x-10 lg:items-end" data-reveal>
          <div className="lg:col-span-7">
            {block.eyebrow && <Eyebrow className="mb-6">{block.eyebrow}</Eyebrow>}
            {block.heading && (
              <h2 id={headingId} className="text-h1 max-w-[16ch]">
                {block.heading}
              </h2>
            )}
          </div>
          <div className="lg:col-span-5 [&>div]:mt-8">
            {block.body && <p className="text-lead muted max-w-[46ch]">{block.body}</p>}
            {buttons}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={`relative overflow-hidden ${image ? 'surface-photo bg-ink-900 text-on-dark' : `surface-${surface} border-b hairline`}`} aria-labelledby={block.heading ? headingId : undefined}>
      {image && (
        <div className="absolute inset-0 photo scrim-hero">
          <Picture image={image} sizes="100vw" />
        </div>
      )}
      <div className="relative z-10 wrap py-[clamp(6rem,4rem+8vw,11rem)]" data-reveal>
        <div className="max-w-[640px]">
          {block.eyebrow && <Eyebrow className="mb-6">{block.eyebrow}</Eyebrow>}
          {block.heading && (
            <h2 id={headingId} className="text-h1 max-w-[16ch]">
              {block.heading}
            </h2>
          )}
          {block.body && <p className={`mt-6 text-lead max-w-[46ch] ${image ? 'text-on-dark-muted' : 'muted'}`}>{block.body}</p>}
          {buttons}
        </div>
      </div>
    </section>
  )
}
