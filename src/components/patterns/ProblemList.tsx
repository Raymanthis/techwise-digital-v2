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

/**
 * PR · answer — a problem in the visitor's words at h3 size, with the plain answer beside it (below on phones).
 * Not links: the rows explain, the page's other sections act. A platform's "What it's for".
 */
export function AnswerList({ items }: { items: { key: string | number; problem: string; answer?: string | null }[] }) {
  return (
    <ul className="answer-list">
      {items.map((p) => (
        <li key={p.key} className="answer-row">
          <h3 className="text-h3 font-display">{p.problem}</h3>
          {p.answer && <p className="muted leading-relaxed max-w-[52ch]">{p.answer}</p>}
        </li>
      ))}
    </ul>
  )
}
