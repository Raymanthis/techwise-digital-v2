'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'

import { Tag } from '@/components/ui/Tag'

import type { Scenario } from './Scenarios'

/** XS · switch: titles as a vertical tab list; the chosen story sits in the card beside it. */
export function ScenarioSwitch({ items, label, name }: { items: Scenario[]; label: string; name: string }) {
  const [i, setI] = useState(0)
  const id = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const pick = (n: number) => {
    setI(n)
    refs.current[n]?.focus()
  }
  const onKey = (e: KeyboardEvent) => {
    const last = items.length - 1
    const map: Record<string, number> = { ArrowDown: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }
    if (e.key in map) {
      e.preventDefault()
      pick(map[e.key])
    }
  }
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-10 items-start">
      <div className="scn-tabs lg:col-span-5" role="tablist" aria-orientation="vertical" aria-label={name} onKeyDown={onKey}>
        {items.map((s, n) => (
          <button
            key={s.key}
            ref={(el) => {
              refs.current[n] = el
            }}
            type="button"
            role="tab"
            id={`${id}-t${n}`}
            aria-selected={n === i}
            aria-controls={`${id}-p${n}`}
            tabIndex={n === i ? 0 : -1}
            className="scn-tab"
            onClick={() => pick(n)}
          >
            <span className="scn-tab-n tabular-nums" aria-hidden>
              {String(n + 1).padStart(2, '0')}
            </span>
            <span className="min-w-0">{s.title}</span>
          </button>
        ))}
      </div>
      {items.map((s, n) => (
        <div key={s.key} role="tabpanel" id={`${id}-p${n}`} aria-labelledby={`${id}-t${n}`} hidden={n !== i} className="scn-panel lg:col-span-7">
          <Tag>{label}</Tag>
          <h3 className="mt-6 text-h3 max-w-[24ch]">{s.title}</h3>
          {s.body && <p className="mt-5 text-lead muted max-w-[56ch]">{s.body}</p>}
        </div>
      ))}
    </div>
  )
}
