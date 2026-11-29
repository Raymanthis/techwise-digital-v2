import { Check } from 'lucide-react'
import type { ReactNode } from 'react'

import { Tag } from '@/components/ui/Tag'

export type TierRow =
  | { kind: 'text'; label: string; values: (string | null)[]; sub?: boolean }
  | { kind: 'check'; label: string; values: boolean[] }
  | { kind: 'group'; label: string }

/**
 * Support plans: tiers as columns, features as rows (style guide §17). A tick is the accent square, a dash means
 * not included; both carry read-out text. The recommended tier gets an accent top bar, a tint and its tag. Below
 * 1024 px the table becomes one card per tier, so nothing scrolls sideways on a phone.
 */
export function TiersTable({
  caption,
  corner,
  tiers,
  rows,
  labels,
}: {
  caption: string
  /** Caps label in the header's first cell (the service's name), as in the style guide. */
  corner?: string
  tiers: { key: string; name: string; recommended?: boolean }[]
  rows: TierRow[]
  labels: { included?: string; notIncluded?: string; recommended?: string }
}) {
  const mark = (v: boolean): ReactNode =>
    v ? (
      <span className="yes" role="img" aria-label={labels.included}>
        <Check />
      </span>
    ) : (
      <span className="no" role="img" aria-label={labels.notIncluded} />
    )
  const pick = (i: number) => (tiers[i]?.recommended ? 'is-pick' : '')

  return (
    <>
      <div className="hidden lg:block">
        <table className="tiers bg-white table-fixed">
          <caption className="sr-only">{caption}</caption>
          <colgroup>
            <col className="w-[31%]" />
            {tiers.map((t) => (
              <col key={t.key} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {corner ? <th scope="col" className="caps-micro">{corner}</th> : <td />}
              {tiers.map((t, i) => (
                <th key={t.key} scope="col" className={pick(i)}>
                  {t.recommended && labels.recommended && <Tag tone="accent" className="mb-2">{labels.recommended}</Tag>}
                  <span className="block font-display text-[19px] font-medium">{t.name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) =>
              r.kind === 'group' ? (
                <tr key={r.label} className="tiers-group">
                  <th scope="rowgroup" colSpan={tiers.length + 1}>
                    {r.label}
                  </th>
                </tr>
              ) : (
                <tr key={r.label}>
                  <th scope="row" className={r.kind === 'text' && r.sub ? 'tiers-sub' : ''}>
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={tiers[i]?.key ?? i} className={pick(i)}>
                      {r.kind === 'check' ? mark(v as boolean) : <span className="text-[14px]">{v as string | null}</span>}
                    </td>
                  ))}
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>

      <ul className="grid gap-4 md:grid-cols-3 lg:hidden" aria-label={caption}>
        {tiers.map((t, i) => (
          <li key={t.key} className={`card tier-card ${t.recommended ? 'is-pick' : ''}`}>
            <div className="p-6 pb-5">
              {t.recommended && labels.recommended && <Tag tone="accent" className="mb-3">{labels.recommended}</Tag>}
              <h3 className="text-h4">{t.name}</h3>
            </div>
            <ul className="px-6 pb-4">
              {rows.map((r) =>
                r.kind === 'group' ? (
                  <li key={r.label} className="caps-micro muted pt-5 pb-1">
                    {r.label}
                  </li>
                ) : (
                  <li key={r.label} className="flex items-center justify-between gap-4 py-3 border-t hairline">
                    <span className="text-[14px]">{r.label}</span>
                    <span className="text-[14px] font-medium text-right">{r.kind === 'check' ? mark(r.values[i]) : r.values[i]}</span>
                  </li>
                ),
              )}
            </ul>
          </li>
        ))}
      </ul>
    </>
  )
}
