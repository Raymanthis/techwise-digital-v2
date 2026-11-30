import { Check } from 'lucide-react'

/**
 * SG — "Is this you?": statements in the visitor's own words, each ticked — read as recognition, not as a
 * bullet list. Variants: `rows` (one per ruled row at h3, beside a sticky heading) and `grid` (two columns of
 * ruled rows at h4, under a heading — for four short signs on a wide band).
 */
export function SignList({ items, variant = 'rows' }: { items: { key: string; text: string }[]; variant?: 'rows' | 'grid' }) {
  if (variant === 'grid') {
    return (
      <ul className="grid gap-x-10 md:grid-cols-2 border-t hairline">
        {items.map((s, i) => (
          // An odd count never leaves a lone row: the last one runs the full width.
          <li key={s.key} className={items.length % 2 === 1 && i === items.length - 1 ? 'sign-row md:col-span-2' : 'sign-row'}>
            <span className="icon-tile" aria-hidden>
              <Check strokeWidth={2.6} />
            </span>
            <p className="text-h4 font-display">{s.text}</p>
          </li>
        ))}
      </ul>
    )
  }
  return (
    <ul className="sign-list">
      {items.map((s) => (
        <li key={s.key} className="sign-row">
          <span className="icon-tile" aria-hidden>
            <Check strokeWidth={2.6} />
          </span>
          <p className="text-h3 font-display">{s.text}</p>
        </li>
      ))}
    </ul>
  )
}
