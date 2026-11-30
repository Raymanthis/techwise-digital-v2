import { Info, Scale } from 'lucide-react'

export type ComplianceNote = { key: string; label: string; body?: string | null }

/**
 * CN — rules worth knowing (new). Each rule in plain terms: what it asks of an organisation and how the tools can
 * support it, never a claim of compliance. The note under them (Site copy) says they are summaries, not advice.
 * Variants:
 * - `rows`: ruled rows with a small scale tile, for the right-hand side of a split section;
 * - `boxed`: a white panel with an ink top rule and the rules in two columns, the note across its foot.
 */
export function ComplianceNotes({ items, note, variant = 'rows' }: { items: ComplianceNote[]; note?: string | null; variant?: 'rows' | 'boxed' }) {
  const foot = note ? (
    <p className="cn-note">
      <Info size={15} aria-hidden />
      <span>{note}</span>
    </p>
  ) : null
  if (variant === 'boxed') {
    return (
      <div className="cn-box">
        <dl className={`grid gap-x-12 gap-y-10 ${items.length > 1 ? 'md:grid-cols-2' : ''}`}>
          {items.map((c) => (
            <div key={c.key} className="min-w-0">
              <dt className="text-h4 font-display">{c.label}</dt>
              {c.body && <dd className="mt-3 text-[15px] muted leading-relaxed">{c.body}</dd>}
            </div>
          ))}
        </dl>
        {foot && <div className="mt-10 pt-6 border-t hairline">{foot}</div>}
      </div>
    )
  }
  return (
    <div>
      <dl className="cn-list">
        {items.map((c) => (
          <div key={c.key} className="cn-row">
            <dt className="text-h4 font-display">
              <span className="index-tile" aria-hidden>
                <Scale size={15} strokeWidth={2} />
              </span>
              {c.label}
            </dt>
            {c.body && <dd className="mt-2 text-[15px] muted leading-relaxed max-w-[62ch]">{c.body}</dd>}
          </div>
        ))}
      </dl>
      {foot && <div className="mt-8">{foot}</div>}
    </div>
  )
}
