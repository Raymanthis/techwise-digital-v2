'use client'

import { useEffect, useState, type ReactNode } from 'react'

import { fill } from '@/lib/view/copy'

export type FilterCard = { group: string; key: string; needs: string[]; node: ReactNode; wide: ReactNode }

/** Columns (≤ 4) and whether the first card spans two, so `n` cards fill every row. */
export function gridFor(n: number): { cols: 2 | 3 | 4; wide: boolean } {
  for (const cols of [4, 3, 2] as const) {
    if (n % cols === 0) return { cols, wide: false }
    if ((n + 1) % cols === 0 && n > 1) return { cols, wide: true }
  }
  return { cols: 2, wide: n === 1 }
}

const COLS = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' } as const

export function NeedFilterGrid({
  groups,
  cards,
  needs,
  labels,
}: {
  groups: { key: string; id?: string; label: string }[]
  cards: FilterCard[]
  needs: { value: string; label: string }[]
  labels: { filter?: string; all?: string; result?: string; count?: string }
}) {
  const [need, setNeed] = useState<string>('')

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('need') ?? ''
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is only readable after mount
    if (needs.some((n) => n.value === q)) setNeed(q)
  }, [needs])

  const choose = (value: string) => {
    setNeed(value)
    const url = new URL(window.location.href)
    if (value) url.searchParams.set('need', value)
    else url.searchParams.delete('need')
    window.history.replaceState(null, '', url)
  }

  const shown = cards.filter((c) => !need || c.needs.includes(need))
  const result = fill(labels.result, { n: shown.length })

  return (
    <div>
      {needs.length > 0 && (
        <div className="need-filter">
          <p className="caps-micro muted" id="need-filter-label">
            {labels.filter}
          </p>
          <div className="seg need-seg" role="group" aria-labelledby="need-filter-label">
            {[{ value: '', label: labels.all! }, ...needs].map((n) => (
              <button key={n.value || 'all'} type="button" className="seg-btn" aria-pressed={need === n.value} onClick={() => choose(n.value)}>
                {n.label}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {need ? result : ''}
          </p>
        </div>
      )}
      <div className="grid gap-16 lg:gap-20">
        {groups.map((g) => {
          const inGroup = shown.filter((c) => c.group === g.key)
          if (!inGroup.length) return null
          const { cols, wide } = gridFor(inGroup.length)
          return (
            <section key={g.key} id={g.id} aria-labelledby={g.id ? `${g.id}-title` : undefined} className="scroll-mt-28">
              <div className="flex items-baseline justify-between gap-6 border-b hairline pb-5 mb-6">
                <h3 id={g.id ? `${g.id}-title` : undefined} className="text-h3">
                  {g.label}
                </h3>
                {labels.count && <p className="caps-micro muted shrink-0">{fill(labels.count, { n: inGroup.length })}</p>}
              </div>
              <ul className={`grid gap-4 ${COLS[cols]}`}>
                {inGroup.map((c, i) => (
                  <li key={c.key} className={`min-w-0 ${wide && i === 0 ? 'md:col-span-2' : ''}`}>
                    {wide && i === 0 ? c.wide : c.node}
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
