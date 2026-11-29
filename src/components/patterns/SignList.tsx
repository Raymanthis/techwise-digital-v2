import { Check } from 'lucide-react'

/**
 * "Is this you?": statements in the visitor's own words, each set large and ticked — read as recognition, one
 * per ruled row, not as a bullet list.
 */
export function SignList({ items }: { items: { key: string; text: string }[] }) {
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
