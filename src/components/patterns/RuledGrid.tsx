import type { ReactNode } from 'react'

export type RuledItem = { key: string; title: string; line?: string | null; icon?: ReactNode }

/** Columns that fill every row (never a lone item): 4, 7 and 8 sit four across, others three. */
const fullRows = (n: number) => ([4, 7, 8].includes(n) ? 'lg:grid-cols-4' : 'lg:grid-cols-3')

/**
 * RG — the ruled grid: items under a hairline, each with a small index (or an icon tile), a title and a sentence.
 * Variants:
 * - `index` (default): three or four across, title at h4 — a service's deliverables;
 * - `pairs`: two across with titles at h3 and room for a longer paragraph — an industry's challenges;
 * - `icons`: as `index` with an accent icon tile in place of the number.
 */
export function RuledGrid({ items, variant = 'index' }: { items: RuledItem[]; variant?: 'index' | 'pairs' | 'icons' }) {
  if (variant === 'pairs') {
    return (
      <ol className="grid gap-x-12 gap-y-12 md:grid-cols-2">
        {items.map((d, i) => (
          <li key={d.key} className="min-w-0 border-t hairline pt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6">
            <span className="rg-n tabular-nums" aria-hidden>
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <h3 className="text-h3">{d.title}</h3>
              {d.line && <p className="mt-4 muted leading-relaxed max-w-[48ch]">{d.line}</p>}
            </div>
          </li>
        ))}
      </ol>
    )
  }
  return (
    <ol className={`grid gap-x-8 gap-y-10 sm:grid-cols-2 ${fullRows(items.length)}`}>
      {items.map((d, i) => (
        <li key={d.key} className="min-w-0 border-t hairline pt-5">
          {variant === 'icons' && d.icon ? (
            <span className="icon-tile" aria-hidden>
              {d.icon}
            </span>
          ) : (
            <span className="caps-micro muted tabular-nums" aria-hidden>
              {String(i + 1).padStart(2, '0')}
            </span>
          )}
          <h3 className="mt-4 text-h4">{d.title}</h3>
          {d.line && <p className="mt-3 text-[15px] muted leading-relaxed max-w-[38ch]">{d.line}</p>}
        </li>
      ))}
    </ol>
  )
}
