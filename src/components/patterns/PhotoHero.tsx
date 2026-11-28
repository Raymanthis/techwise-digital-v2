import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { Picture } from '@/components/ui/Picture'
import { ButtonLink } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Tag'
import type { ImageData } from '@/lib/view/image'

export type HeroLink = { label: string; href: string }
export type HeroCorner = { href: string; caption: string; label: string; image: ImageData | null }

/**
 * The reference's first screen: full-bleed photo under the hero scrim, the header laid over it (`data-hero`),
 * display headline, one line, two buttons bottom-left and a small corner card bottom-right.
 */
export function PhotoHero({
  image,
  heading,
  lead,
  eyebrow,
  primary,
  secondary,
  corner,
  children,
}: {
  image: ImageData | null
  heading: string
  lead?: string | null
  eyebrow?: string | null
  primary?: HeroLink | null
  secondary?: HeroLink | null
  corner?: HeroCorner | null
  /** Style guide only: extra layers (e.g. a contained header). */
  children?: ReactNode
}) {
  return (
    <section data-hero className="relative surface-photo bg-ink-900 text-on-dark min-h-[min(900px,100svh)] flex flex-col overflow-hidden">
      {image && (
        <div className="absolute inset-0 photo scrim-hero">
          <Picture image={image} priority sizes="100vw" />
        </div>
      )}
      {children}
      <div className="relative z-10 wrap flex-1 flex flex-col justify-end pb-10 lg:pb-14 pt-[calc(var(--header-h)+5rem)]">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 xl:col-span-7">
            {eyebrow && <Eyebrow className="mb-6">{eyebrow}</Eyebrow>}
            <h1 className="text-display max-w-[14ch]">{heading}</h1>
            {lead && <p className="mt-6 max-w-[46ch] text-lead text-on-dark-muted">{lead}</p>}
            {(primary || secondary) && (
              <div className="mt-10 flex flex-wrap gap-3">
                {primary && <ButtonLink href={primary.href}>{primary.label}</ButtonLink>}
                {secondary && (
                  <ButtonLink href={secondary.href} variant="ghost">
                    {secondary.label}
                  </ButtonLink>
                )}
              </div>
            )}
          </div>
          {corner && <HeroCornerCard corner={corner} />}
        </div>
      </div>
    </section>
  )
}

function HeroCornerCard({ corner }: { corner: HeroCorner }) {
  return (
    <Link
      href={corner.href}
      data-nav-name={corner.label}
      className="hero-corner lg:col-span-3 lg:col-start-10 group justify-self-end w-full max-w-[240px]"
    >
      {corner.image && (
        <span className="relative block aspect-[16/9] photo">
          <Picture image={corner.image} decorative sizes="240px" />
          <span className="absolute inset-0 z-10 grid place-items-center" aria-hidden>
            <span className="icon-tile">
              <ChevronRight strokeWidth={2.4} />
            </span>
          </span>
        </span>
      )}
      <span className="block text-center caps-micro py-2.5">
        {corner.caption}
        <span className="sr-only"> — {corner.label}</span>
      </span>
    </Link>
  )
}
