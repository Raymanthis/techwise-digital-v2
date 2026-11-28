import Link from 'next/link'
import type { ReactNode } from 'react'

import { Prompt } from '@/components/ui/Button'

export type ProblemItem = { key: string | number; statement: string; href: string; fix: string; icon?: ReactNode }

/** Problem rows: the pain at h3 size, the fix in caps with its icon, the prompt chip; the whole row is the link. */
export function ProblemList({ items }: { items: ProblemItem[] }) {
  return (
    <ul className="problem-list">
      {items.map((p) => (
        <li key={p.key}>
          <Link href={p.href} data-nav-name={p.fix} className="problem-row">
            <span className="text-h3 font-display">{p.statement}</span>
            <span className="problem-fix caps-micro muted">
              {p.icon}
              {p.fix}
            </span>
            <Prompt className="problem-chip" />
          </Link>
        </li>
      ))}
    </ul>
  )
}
