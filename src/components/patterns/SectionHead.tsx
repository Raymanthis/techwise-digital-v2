import type { ReactNode } from 'react'

import { ActionLink } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Tag'

/**
 * A section's opening, in the reference's two forms:
 * - `label`: the heading *is* the eyebrow (the reference's "Our services" band) — an `<h2>` set in tiny caps with
 *   the square, optionally followed by a statement line in display type;
 * - `title`: an optional eyebrow, then the `<h2>` at h2 size, with an intro beside or under it.
 * An action link (or any node, e.g. carousel arrows) sits top-right, aligned to the heading's last line.
 */
export function SectionHead({
  heading,
  form = 'title',
  eyebrow,
  intro,
  statement,
  action,
  aside,
  id,
  size = 'title',
  className = '',
}: {
  heading: string
  form?: 'title' | 'label'
  eyebrow?: string | null
  intro?: string | null
  /** `label` form only: the display line under the eyebrow. */
  statement?: string | null
  action?: { label: string; href: string } | null
  aside?: ReactNode
  id?: string
  /** `statement`: a long, sentence-length heading set smaller and wider. */
  size?: 'title' | 'statement'
  className?: string
}) {
  const right = aside ?? (action ? <ActionLink href={action.href}>{action.label}</ActionLink> : null)
  return (
    <div className={`flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10 ${className}`}>
      <div className="min-w-0">
        {form === 'label' ? (
          <>
            <h2 id={id} className="eyebrow caps-micro">
              {heading}
            </h2>
            {statement && <p className="mt-5 text-h3 font-display max-w-[30ch]">{statement}</p>}
          </>
        ) : (
          <>
            {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
            <h2 id={id} className={size === 'statement' ? 'text-h3 max-w-[32ch]' : 'text-h2 max-w-[20ch]'}>
              {heading}
            </h2>
            {intro && <p className="mt-5 muted max-w-[52ch]">{intro}</p>}
          </>
        )}
      </div>
      {right && <div className="shrink-0 sm:pb-1.5">{right}</div>}
    </div>
  )
}
