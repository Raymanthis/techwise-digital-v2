import { ButtonLink } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import type { CtaBandBlock as CtaBandData } from '@/payload-types'

import { cta, imageOfLinkedPage } from './shared'

/**
 * Closing call to action over a full-bleed photo with the hero scrim: heading, one line, primary + ghost buttons.
 * The block has no image of its own, so it shows the photo of the page its main button leads to (Contact).
 * Without a photo it stays a photo-less band on paper rather than ink, so it never meets the ink footer.
 */
export async function CtaBandBlock({ block }: { block: CtaBandData }) {
  const primary = cta(block.primaryCta)
  const secondary = cta(block.secondaryCta)
  if (!block.heading && !primary) return null
  const image = await imageOfLinkedPage(primary?.href ?? secondary?.href)
  const headingId = block.id ? `cta-${block.id}` : undefined

  return (
    <section className={`relative overflow-hidden ${image ? 'surface-photo bg-ink-900 text-on-dark' : 'surface-paper border-b hairline'}`} aria-labelledby={block.heading ? headingId : undefined}>
      {image && (
        <div className="absolute inset-0 photo scrim-hero">
          <Picture image={image} sizes="100vw" />
        </div>
      )}
      <div className="relative z-10 wrap py-[clamp(6rem,4rem+8vw,11rem)]" data-reveal>
        <div className="max-w-[640px]">
          {block.heading && (
            <h2 id={headingId} className="text-h1 max-w-[16ch]">
              {block.heading}
            </h2>
          )}
          {block.body && <p className={`mt-6 text-lead max-w-[46ch] ${image ? 'text-on-dark-muted' : 'muted'}`}>{block.body}</p>}
          {(primary || secondary) && (
            <div className="mt-10 flex flex-wrap gap-3">
              {primary && <ButtonLink href={primary.href}>{primary.label}</ButtonLink>}
              {secondary && (
                <ButtonLink href={secondary.href} variant={image ? 'ghost' : 'outline'}>
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
