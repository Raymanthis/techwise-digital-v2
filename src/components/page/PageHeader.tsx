import Link from 'next/link'
import type { ReactNode } from 'react'

import { ButtonLink, Prompt } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import { Eyebrow } from '@/components/ui/Tag'
import type { ImageData } from '@/lib/view/image'

export type PageHeaderAction = { label: string; href: string; variant?: 'primary' | 'ghost' }
export type PageHeaderJump = { label: string; href: string; count?: string }

/**
 * The inner-page opener, shared by every template after Home. It continues the solid ink header (PRD §5) as one
 * dark block: breadcrumb at the top, then eyebrow (with an optional icon tile), the `<h1>`, the lead line and up to
 * two buttons.
 * - With `media`: the text holds the left half and the photo (olive grade) fills the right 5/12 from the header
 *   to the band's edge and off the right of the screen; on phones it follows the text, full width.
 * - Without: an editorial split — the title large on the left, lead, buttons and `aside` (a course's price card,
 *   say) bottom-aligned on the right.
 * - `jump` (hubs, the editorial form): a short ruled list under the lead that jumps to each group further down,
 *   with how many pages it holds — the hub's contents at a glance.
 * Short titles are set at display size, long ones (product and service names run to 35 characters) at h1.
 * `titleAs` is for the pattern previews only, where several openers share one page.
 */
export function PageHeader({
  breadcrumb,
  eyebrow,
  icon,
  title,
  lead,
  actions = [],
  media,
  aside,
  jump,
  jumpLabel,
  titleAs: Title = 'h1',
  id = 'page-title',
}: {
  breadcrumb?: ReactNode
  eyebrow?: string | null
  /** A small accent tile before the eyebrow (the record's Lucide icon). */
  icon?: ReactNode
  title: string
  lead?: string | null
  actions?: PageHeaderAction[]
  media?: ImageData | null
  aside?: ReactNode
  jump?: PageHeaderJump[]
  /** The jump list's name, read out. Without it the list is left out. */
  jumpLabel?: string
  titleAs?: 'h1' | 'h2'
  id?: string
}) {
  const titleSize = title.length > 24 ? 'text-h1' : 'text-display'
  const kicker = eyebrow ? (
    icon ? (
      <p className="flex items-center gap-3 caps-micro text-on-dark-muted">
        <span className="icon-tile" aria-hidden>
          {icon}
        </span>
        {eyebrow}
      </p>
    ) : (
      <Eyebrow>{eyebrow}</Eyebrow>
    )
  ) : null
  const buttons = actions.length > 0 && (
    <div className="flex flex-wrap gap-3">
      {actions.map((a) => (
        <ButtonLink key={a.href} href={a.href} variant={a.variant ?? 'primary'}>
          {a.label}
        </ButtonLink>
      ))}
    </div>
  )
  const leadLine = lead && <p className="text-lead text-on-dark-muted max-w-[46ch]">{lead}</p>
  const jumps =
    jump && jump.length > 0 && jumpLabel ? (
      <nav aria-label={jumpLabel} className="head-jump">
        <ul>
          {jump.map((j) => (
            <li key={j.href}>
              <Link href={j.href} className="head-jump-row">
                <span className="caps-label">{j.label}</span>
                {j.count && <span className="caps-micro text-on-dark-muted tabular-nums">{j.count}</span>}
                <Prompt />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    ) : null

  return (
    <section className={`page-head surface-ink ${media ? 'page-head--media' : ''}`} aria-labelledby={id}>
      <div className="page-head-body wrap">
        {breadcrumb && <div className="page-head-crumbs">{breadcrumb}</div>}
        {media ? (
          <div className="page-head-main grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 grid gap-6">
              {kicker}
              <Title id={id} className={titleSize}>
                {title}
              </Title>
              {leadLine}
              {buttons && <div className="mt-2">{buttons}</div>}
              {aside}
            </div>
          </div>
        ) : (
          <div className="page-head-main grid lg:grid-cols-12 gap-x-10 gap-y-8 lg:items-end">
            <div className="lg:col-span-7 grid gap-7">
              {kicker}
              <Title id={id} className={`${titleSize} max-w-[15ch]`}>
                {title}
              </Title>
            </div>
            {(leadLine || buttons || aside || jumps) && (
              <div className="lg:col-span-5 grid gap-8 lg:pb-2">
                {leadLine}
                {buttons}
                {aside}
                {jumps}
              </div>
            )}
          </div>
        )}
      </div>
      {media && (
        <div className="page-head-media photo">
          <Picture image={media} priority sizes="(min-width: 1024px) 42vw, 100vw" />
        </div>
      )}
    </section>
  )
}
