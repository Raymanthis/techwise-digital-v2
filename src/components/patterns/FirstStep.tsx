import type { ReactNode } from 'react'

import { ButtonLink } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import { Eyebrow } from '@/components/ui/Tag'
import type { ImageData } from '@/lib/view/image'

export type FirstStepData = {
  eyebrow?: string | null
  title: string
  body?: string | null
  cta?: { label: string; href: string } | null
  /** `band` only: How we work's three steps — the first lit as "you start here", the rest after a small label. */
  track?: { thenLabel?: string | null; steps: string[] } | null
  image?: ImageData | null
}

/**
 * FS — the first step (new). One fixed, concrete thing to do first, set as a deliberate moment rather than a
 * paragraph. The accent square "01" is the delivery track's "you start here". Variants:
 * - `panel`: eyebrow and title on the left; on the right a card with the numbered square, the body and the button;
 * - `band`: the title at h1 size with the body and button, and a short vertical track — 01 lit, then the steps that
 *   follow (meant for an ink band, reads on paper too);
 * - `photo`: a graded photo beside the text. Without an image it falls back to `panel`.
 */
export function FirstStep({ data, variant = 'panel', headingId }: { data: FirstStepData; variant?: 'panel' | 'band' | 'photo'; headingId?: string }) {
  const button = data.cta ? (
    <ButtonLink href={data.cta.href} data-nav-name={data.title}>
      {data.cta.label}
    </ButtonLink>
  ) : null
  const kicker = data.eyebrow ? <Eyebrow>{data.eyebrow}</Eyebrow> : null

  if (variant === 'band') {
    const steps = data.track?.steps.filter(Boolean) ?? []
    return (
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-10 items-end">
        <div className="lg:col-span-7 grid gap-7 justify-items-start">
          {kicker}
          <h2 id={headingId} className="text-h1 max-w-[16ch]">
            {data.title}
          </h2>
          {data.body && <p className="text-lead muted max-w-[52ch]">{data.body}</p>}
          {button && <div className="mt-3">{button}</div>}
        </div>
        {steps.length > 0 && (
          <ol className="fs-track lg:col-span-4 lg:col-start-9">
            {steps.map((s, i) => (
              <li key={s} className={i === 0 ? 'is-now' : ''}>
                {i === 1 && data.track?.thenLabel && <span className="fs-then caps-micro muted">{data.track.thenLabel}</span>}
                <span className="step-node" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={i === 0 ? 'text-h4 font-display' : 'text-[15px] muted'}>{s}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    )
  }

  if (variant === 'photo' && data.image) {
    return (
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-10 items-center">
        <div className="lg:col-span-6 photo aspect-[4/3]">
          <Picture image={data.image} sizes="(min-width: 1024px) 640px, 100vw" />
        </div>
        <div className="lg:col-span-5 lg:col-start-8 grid gap-6 justify-items-start">
          {kicker}
          <h2 id={headingId} className="text-h2 max-w-[16ch]">
            {data.title}
          </h2>
          {data.body && <p className="text-lead muted max-w-[46ch]">{data.body}</p>}
          {button && <div className="mt-3">{button}</div>}
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-10 items-start">
      <div className="lg:col-span-5 grid gap-5 justify-items-start">
        {kicker}
        <h2 id={headingId} className="text-h2 max-w-[14ch]">
          {data.title}
        </h2>
      </div>
      <FirstStepCard body={data.body} button={button} />
    </div>
  )
}

function FirstStepCard({ body, button }: { body?: string | null; button: ReactNode }) {
  return (
    <div className="fs-card lg:col-span-7">
      <span className="step-node fs-node" aria-hidden>
        01
      </span>
      {body && <p className="text-lead max-w-[48ch]">{body}</p>}
      {button && <div className="mt-8">{button}</div>}
    </div>
  )
}
