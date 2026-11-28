'use client'

import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

/* ---------- Switch ---------- */
export function Switch({ label, defaultChecked = false, disabled = false, description }: { label: string; defaultChecked?: boolean; disabled?: boolean; description?: string }) {
  const [on, setOn] = useState(defaultChecked)
  const id = useId()
  return (
    <div className="flex items-start justify-between gap-6">
      <span>
        <span id={`${id}-l`} className="block text-[15px] font-medium">{label}</span>
        {description && <span id={`${id}-d`} className="field-hint block mt-0.5">{description}</span>}
      </span>
      <button
        type="button"
        role="switch"
        className="switch"
        aria-checked={on}
        aria-labelledby={`${id}-l`}
        aria-describedby={description ? `${id}-d` : undefined}
        aria-disabled={disabled || undefined}
        onClick={() => !disabled && setOn((v) => !v)}
      />
    </div>
  )
}

/* ---------- Segmented tabs (role=tablist) ---------- */
export function Segmented({ tabs, label, defaultIndex = 0, onChange, panels }: { tabs: string[]; label: string; defaultIndex?: number; onChange?: (i: number) => void; panels?: ReactNode[] }) {
  const [i, setI] = useState(defaultIndex)
  const id = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const pick = (n: number) => {
    setI(n)
    onChange?.(n)
    refs.current[n]?.focus()
  }
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }
    if (e.key in map) {
      e.preventDefault()
      pick(map[e.key])
    }
  }
  return (
    <div>
      <div className="seg" role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map((t, n) => (
          <button
            key={t}
            ref={(el) => { refs.current[n] = el }}
            type="button"
            role="tab"
            id={`${id}-t${n}`}
            aria-selected={n === i}
            aria-controls={panels ? `${id}-p${n}` : undefined}
            tabIndex={n === i ? 0 : -1}
            className="seg-btn"
            onClick={() => pick(n)}
          >
            {t}
          </button>
        ))}
      </div>
      {panels?.map((p, n) => (
        <div key={n} role="tabpanel" id={`${id}-p${n}`} aria-labelledby={`${id}-t${n}`} hidden={n !== i} className="mt-6">
          {p}
        </div>
      ))}
    </div>
  )
}

/* ---------- Accordion (one open at a time) ---------- */
export type AccordionItem = { title: string; body: ReactNode; media?: ReactNode }

export function Accordion({ items, defaultOpen = 0, size = 'lg', onOpen }: { items: AccordionItem[]; defaultOpen?: number; size?: 'lg' | 'md'; onOpen?: (i: number) => void }) {
  const [open, setOpen] = useState<number>(defaultOpen)
  const id = useId()
  return (
    <div className="border-t hairline">
      {items.map((it, i) => {
        const expanded = open === i
        return (
          <div key={it.title} className="acc-row">
            <h3 className="m-0">
              <button
                type="button"
                id={`${id}-b${i}`}
                className="acc-btn"
                aria-expanded={expanded}
                aria-controls={`${id}-p${i}`}
                onClick={() => {
                  const n = expanded ? -1 : i
                  setOpen(n)
                  if (n >= 0) onOpen?.(n)
                }}
              >
                <span className={size === 'lg' ? 'text-h3 font-display' : 'text-h4 font-display'}>{it.title}</span>
                <span className="toggle-chip" aria-hidden>
                  <ChevronDown />
                </span>
              </button>
            </h3>
            <div className="acc-panel" id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`}>
              <div>
                <div className="pb-5 max-w-[56ch]">{it.body}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** Services accordion on ink with a photo that swaps per open row (reference section 6). */
export function AccordionWithMedia({ items, footer }: { items: AccordionItem[]; footer?: ReactNode }) {
  const [i, setI] = useState(0)
  if (!items.some((it) => it.media)) {
    return (
      <div>
        <AccordionInner items={items} onOpen={setI} />
        {footer && <div className="mt-10">{footer}</div>}
      </div>
    )
  }
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 items-start">
      <div className="relative aspect-square">
        {items.map((it, n) => (
          <div key={it.title} className="absolute inset-0 transition-opacity duration-[var(--motion-slow)]" style={{ opacity: n === i ? 1 : 0 }} aria-hidden={n !== i}>
            {it.media}
          </div>
        ))}
      </div>
      <div>
        <AccordionInner items={items} onOpen={setI} />
        {footer && <div className="mt-10">{footer}</div>}
      </div>
    </div>
  )
}
function AccordionInner({ items, onOpen }: { items: AccordionItem[]; onOpen: (i: number) => void }) {
  return <Accordion items={items} onOpen={onOpen} />
}

/* ---------- Rail with the custom rail scrollbar ---------- */
export function Rail({ children, label }: { children: ReactNode; label: string }) {
  const scroller = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [m, setM] = useState({ left: 0, width: 100, atStart: true, atEnd: false })
  const [drag, setDrag] = useState(false)

  const measure = useCallback(() => {
    const el = scroller.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const width = (el.clientWidth / el.scrollWidth) * 100
    const left = max > 0 ? (el.scrollLeft / max) * (100 - width) : 0
    setM({ left, width, atStart: el.scrollLeft <= 1, atEnd: el.scrollLeft >= max - 1 })
  }, [])

  useEffect(() => {
    measure()
    const el = scroller.current
    el?.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      el?.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  const page = (dir: 1 | -1) => {
    const el = scroller.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  const seek = (clientX: number, grabOffset = 0) => {
    const el = scroller.current
    const tr = track.current?.getBoundingClientRect()
    if (!el || !tr) return
    const thumbW = (m.width / 100) * tr.width
    const ratio = (clientX - tr.left - grabOffset) / (tr.width - thumbW)
    el.scrollLeft = Math.min(1, Math.max(0, ratio)) * (el.scrollWidth - el.clientWidth)
  }

  return (
    <div>
      <div ref={scroller} className="scroll-none overflow-x-auto snap-x snap-mandatory" tabIndex={0} role="region" aria-label={label}>
        <div className="flex gap-4 w-max">{children}</div>
      </div>
      <div className="mt-6 flex items-center gap-6">
        <div
          ref={track}
          className="rail-track flex-1"
          aria-hidden
          onPointerDown={(e) => {
            const tr = track.current!.getBoundingClientRect()
            const thumbW = (m.width / 100) * tr.width
            const thumbX = tr.left + (m.left / 100) * tr.width
            const onThumb = e.clientX >= thumbX && e.clientX <= thumbX + thumbW
            const grab = onThumb ? e.clientX - thumbX : thumbW / 2
            seek(e.clientX, grab)
            setDrag(true)
            const move = (ev: PointerEvent) => seek(ev.clientX, grab)
            const up = () => {
              setDrag(false)
              window.removeEventListener('pointermove', move)
              window.removeEventListener('pointerup', up)
            }
            window.addEventListener('pointermove', move)
            window.addEventListener('pointerup', up)
          }}
        >
          <div className={`rail-thumb ${drag ? 'is-drag' : ''}`} style={{ left: `${m.left}%`, width: `${m.width}%` }} />
        </div>
        <div className="flex gap-1.5">
          <button type="button" className="sq-btn" aria-label="Previous" disabled={m.atStart} onClick={() => page(-1)}>
            <ChevronLeft />
          </button>
          <button type="button" className="sq-btn" aria-label="Next" disabled={m.atEnd} onClick={() => page(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  )
}
