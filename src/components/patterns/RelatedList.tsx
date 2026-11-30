import Link from 'next/link'

import { Prompt } from '@/components/ui/Button'
import { Tag } from '@/components/ui/Tag'

export type RelatedItem = { key: string; kind: string; title: string; href: string; meta?: string | null }

/**
 * RC · list — related courses and guides as ruled rows (new variant): a kind tag, the title, one meta line and the
 * prompt; the whole row is the link. For the handful of related items a record page has (often one course and
 * one article), where a row of cards would leave a lone card or a second card grid on the page.
 */
export function RelatedList({ items }: { items: RelatedItem[] }) {
  return (
    <ul className="rel-list">
      {items.map((r) => (
        <li key={r.key}>
          <Link href={r.href} className="rel-row" data-nav-name={r.title}>
            <span className="rel-kind">
              {r.kind && <Tag>{r.kind}</Tag>}
            </span>
            <span className="min-w-0">
              <span className="block text-h4 font-display">{r.title}</span>
              {r.meta && <span className="block mt-1.5 caps-micro muted">{r.meta}</span>}
            </span>
            <Prompt />
          </Link>
        </li>
      ))}
    </ul>
  )
}
