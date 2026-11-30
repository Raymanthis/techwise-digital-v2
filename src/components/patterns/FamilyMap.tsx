import Link from 'next/link'

import { ActionLink, Prompt } from '@/components/ui/Button'
import { LucideIcon } from '@/components/ui/LucideIcon'
import { Tag } from '@/components/ui/Tag'

export type FamilyMember = { key: string | number; href: string; icon?: string | null; title: string; line?: string | null }

/**
 * FM — product family (new). A parent product and what sits under it, drawn as a small map:
 * - `map`: the parent on the left (large icon tile, its family, name, outcome and an optional link to it), its
 *   products on the right as large ruled rows hung off one hairline spine, and the "also covers" names as square
 *   outline tags. On the parent's own page the link is left out.
 * - `chip`: one line for a child product's opener — "Part of Power Platform" as a link with the parent's tile.
 */
export function FamilyMap({
  parent,
  members,
  alsoCovers,
  labels,
  link,
}: {
  parent: FamilyMember & { family?: string | null }
  members: FamilyMember[]
  alsoCovers?: string[]
  labels: { alsoCovers?: string; link?: string }
  /** Show the parent's link (hub use); on the parent's own page leave it off. */
  link?: boolean
}) {
  const covers = (alsoCovers ?? []).filter(Boolean)
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10 items-start">
      <div className="lg:col-span-5 fam-parent">
        <span className="icon-tile icon-tile--lg" aria-hidden>
          <LucideIcon icon={parent.icon} />
        </span>
        {parent.family && <p className="mt-8 caps-micro muted">{parent.family}</p>}
        <p className="mt-2 text-h2 font-display">{parent.title}</p>
        {parent.line && <p className="mt-4 muted max-w-[40ch]">{parent.line}</p>}
        {covers.length > 0 && labels.alsoCovers && (
          <div className="mt-8">
            <p className="caps-micro muted">{labels.alsoCovers}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {covers.map((c) => (
                <li key={c}>
                  <Tag tone="outline">{c}</Tag>
                </li>
              ))}
            </ul>
          </div>
        )}
        {link && labels.link && (
          <div className="mt-10">
            <ActionLink href={parent.href} data-nav-name={parent.title}>
              {labels.link}
            </ActionLink>
          </div>
        )}
      </div>
      {members.length > 0 && (
        <ul className="fam-members lg:col-span-7">
          {members.map((m) => (
            <li key={m.key}>
              <Link href={m.href} className="fam-row" data-nav-name={m.title}>
                <span className="index-tile" aria-hidden>
                  <LucideIcon icon={m.icon} size={16} strokeWidth={2} />
                </span>
                <span className="min-w-0">
                  <span className="block text-h4 font-display">{m.title}</span>
                  {m.line && <span className="block mt-1 text-[14px] muted">{m.line}</span>}
                </span>
                <Prompt />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** FM · chip — "Part of {parent}" for a child product's opener aside. */
export function FamilyChip({ text, href, icon }: { text: string; href: string; icon?: string | null }) {
  return (
    <Link href={href} className="fam-chip" data-nav-name={text}>
      <span className="index-tile" aria-hidden>
        <LucideIcon icon={icon} size={14} strokeWidth={2} />
      </span>
      <span className="caps-label">{text}</span>
      <Prompt />
    </Link>
  )
}
