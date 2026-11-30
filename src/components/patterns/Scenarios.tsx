import { ActionLink } from '@/components/ui/Button'
import { Tag } from '@/components/ui/Tag'

import { ScenarioSwitch } from './ScenarioSwitch'

export type Scenario = { key: string; title: string; body?: string | null; link?: { label: string; href: string } | null }

/**
 * XS — example scenarios (new). Illustrations of how Microsoft tools meet a sector's pressure, each one labelled
 * "Example scenario" (PRD §6.4: never presented as client work — without the label nothing is shown). Variants:
 * - `ledger`: ruled rows — the label and a numbered square on the left, title and story on the right (an ink band,
 *   the industry page's signature); with `link` each row ends in a link (the Industries hub spotlight);
 * - `switch`: a vertical list of titles on the left that switches the story shown in a card on the right
 *   (paper or white; keyboard ↑ ↓ Home End).
 */
export function Scenarios({ items, label, variant = 'ledger', name }: { items: Scenario[]; label?: string; variant?: 'ledger' | 'switch'; name?: string }) {
  if (!label || !items.length) return null
  if (variant === 'switch') return <ScenarioSwitch items={items} label={label} name={name ?? label} />
  return (
    <ol className="scn-list">
      {items.map((s, i) => (
        <li key={s.key} className="scn-row">
          <div className="scn-meta">
            <span className="step-node" aria-hidden>
              {String(i + 1).padStart(2, '0')}
            </span>
            <Tag tone="outline">{label}</Tag>
          </div>
          <div className="min-w-0">
            <h3 className="text-h3 max-w-[26ch]">{s.title}</h3>
            {s.body && <p className="mt-4 muted leading-relaxed max-w-[60ch]">{s.body}</p>}
            {s.link && (
              <div className="mt-6">
                <ActionLink href={s.link.href}>{s.link.label}</ActionLink>
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
