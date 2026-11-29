'use client'

import { AlertCircle, Check, ChevronDown, Search } from 'lucide-react'
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

/**
 * Custom dropdown (owner rule, 2026-11-28: no native select popups anywhere).
 * WAI-ARIA "select-only combobox" pattern; the searchable variant moves focus to a filter field inside the panel.
 * Keyboard: ↑ ↓ Home End PageUp PageDown, typeahead, Enter/Space select, Esc closes, Tab selects (single) and moves on.
 * Hidden inputs carry the value so the enclosing form posts it.
 */

export type SelectOption = { value: string; label: string; group?: string; hint?: string; disabled?: boolean }

type Props = {
  label: string
  options: SelectOption[]
  name?: string
  placeholder?: string
  hint?: ReactNode
  error?: string
  multiple?: boolean
  searchable?: boolean
  compact?: boolean
  dark?: boolean
  disabled?: boolean
  required?: boolean
  /** `true` reads "(optional)"; a string is the word to show (from Site copy). */
  optionalLabel?: boolean | string
  hideLabel?: boolean
  defaultValue?: string | string[]
  value?: string | string[]
  onChange?: (value: string | string[]) => void
  /** Style guide only: render the panel open on first paint. */
  defaultOpen?: boolean
  className?: string
}

const PAGE = 8

export function Select({
  label,
  options,
  name,
  placeholder = 'Choose…',
  hint,
  error,
  multiple = false,
  searchable = false,
  compact = false,
  dark = false,
  disabled = false,
  required = false,
  optionalLabel = false,
  hideLabel = false,
  defaultValue,
  value: controlled,
  onChange,
  defaultOpen = false,
  className = '',
}: Props) {
  const uid = useId()
  const ids = { label: `${uid}-l`, list: `${uid}-lb`, hint: `${uid}-h`, err: `${uid}-e`, opt: (i: number) => `${uid}-o${i}` }

  const initial = useMemo(() => {
    const v = controlled ?? defaultValue
    return Array.isArray(v) ? v : v ? [v] : []
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const [selected, setSelected] = useState<string[]>(initial)
  const current = controlled !== undefined ? (Array.isArray(controlled) ? controlled : controlled ? [controlled] : []) : selected

  const [open, setOpen] = useState(defaultOpen)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(() => {
    if (!defaultOpen) return -1
    const i = options.findIndex((o) => initial.includes(o.value))
    return i
  })
  const [side, setSide] = useState<'bottom' | 'top'>('bottom')

  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const typed = useRef({ text: '', at: 0 })
  const userOpened = useRef(false)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? options.filter((o) => o.label.toLowerCase().includes(q) || o.group?.toLowerCase().includes(q)) : options
  }, [options, query])

  const commit = useCallback(
    (next: string[]) => {
      if (controlled === undefined) setSelected(next)
      onChange?.(multiple ? next : (next[0] ?? ''))
    },
    [controlled, multiple, onChange],
  )

  const choose = (i: number) => {
    const o = visible[i]
    if (!o || o.disabled) return
    if (multiple) {
      commit(current.includes(o.value) ? current.filter((v) => v !== o.value) : [...current, o.value])
    } else {
      commit([o.value])
      close(true)
    }
  }

  const firstEnabled = (from: number, dir: 1 | -1) => {
    for (let i = from; i >= 0 && i < visible.length; i += dir) if (!visible[i].disabled) return i
    return -1
  }

  const openPanel = (focusIndex?: number) => {
    if (disabled) return
    const sel = visible.findIndex((o) => current.includes(o.value))
    setActive(focusIndex ?? (sel >= 0 ? sel : firstEnabled(0, 1)))
    userOpened.current = true
    setOpen(true)
  }

  function close(returnFocus = false) {
    setOpen(false)
    setQuery('')
    if (returnFocus) triggerRef.current?.focus()
  }

  // Flip upward when there isn't room below.
  useLayoutEffect(() => {
    if (!open || !rootRef.current) return
    if (defaultOpen && !userOpened.current) return
    const r = rootRef.current.getBoundingClientRect()
    const below = window.innerHeight - r.bottom
    setSide(below < 280 && r.top > below ? 'top' : 'bottom')
    if (searchable) searchRef.current?.focus()
  }, [open, searchable])

  // Keep the active option in view.
  useEffect(() => {
    if (!open || active < 0) return
    // Scroll inside the list only (scrollIntoView would also scroll the page).
    const list = listRef.current
    const el = list?.querySelector<HTMLElement>(`#${CSS.escape(ids.opt(active))}`)
    if (!list || !el) return
    const top = el.offsetTop - list.offsetTop
    if (top < list.scrollTop) list.scrollTop = top - 4
    else if (top + el.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = top + el.offsetHeight - list.clientHeight + 4
  }, [active, open]) // eslint-disable-line react-hooks/exhaustive-deps

  // Close on outside pointer.
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  const typeahead = (key: string) => {
    const now = Date.now()
    typed.current = { text: now - typed.current.at > 600 ? key : typed.current.text + key, at: now }
    const t = typed.current.text.toLowerCase()
    const start = active + (typed.current.text.length === 1 ? 1 : 0)
    const order = [...visible.keys()].map((k) => (k + Math.max(start, 0)) % visible.length)
    const hit = order.find((i) => !visible[i].disabled && visible[i].label.toLowerCase().startsWith(t))
    if (hit !== undefined) {
      if (!open) openPanel(hit)
      else setActive(hit)
    }
  }

  const onKey = (e: KeyboardEvent) => {
    const k = e.key
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(k)) {
        e.preventDefault()
        openPanel(k === 'ArrowUp' ? firstEnabled(visible.length - 1, -1) : undefined)
      } else if (k.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) typeahead(k)
      return
    }
    switch (k) {
      case 'ArrowDown': e.preventDefault(); setActive((a) => { const n = firstEnabled(a + 1, 1); return n < 0 ? a : n }); break
      case 'ArrowUp': e.preventDefault(); setActive((a) => { const n = firstEnabled(a - 1, -1); return n < 0 ? a : n }); break
      case 'Home': e.preventDefault(); setActive(firstEnabled(0, 1)); break
      case 'End': e.preventDefault(); setActive(firstEnabled(visible.length - 1, -1)); break
      case 'PageDown': e.preventDefault(); setActive((a) => firstEnabled(Math.min(a + PAGE, visible.length - 1), -1)); break
      case 'PageUp': e.preventDefault(); setActive((a) => firstEnabled(Math.max(a - PAGE, 0), 1)); break
      case 'Enter': e.preventDefault(); if (active >= 0) choose(active); break
      case ' ':
        if (searchable) return
        e.preventDefault(); if (active >= 0) choose(active); break
      case 'Escape': e.preventDefault(); close(true); break
      case 'Tab':
        if (!multiple && active >= 0 && !visible[active]?.disabled) commit([visible[active].value])
        close(false)
        break
      default:
        if (!searchable && k.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) typeahead(k)
    }
  }

  const labels = current.map((v) => options.find((o) => o.value === v)?.label).filter(Boolean) as string[]
  const display = labels.length === 0 ? placeholder : multiple && labels.length > 1 ? `${labels[0]} +${labels.length - 1}` : labels[0]
  const describedBy = [hint ? ids.hint : '', error ? ids.err : ''].filter(Boolean).join(' ') || undefined
  const activeId = open && active >= 0 ? ids.opt(active) : undefined

  let lastGroup: string | undefined
  return (
    <div ref={rootRef} className={`field dd ${compact ? 'dd--compact' : ''} ${dark ? 'dd--dark' : ''} ${className}`}>
      <span id={ids.label} className={`field-label ${hideLabel ? 'sr-only' : ''}`}>
        {label}
        {optionalLabel && <span className="opt"> ({typeof optionalLabel === 'string' ? optionalLabel : 'optional'})</span>}
      </span>
      <div className="relative">
        <button
          ref={triggerRef}
          type="button"
          role="combobox"
          className="dd-trigger"
          aria-labelledby={ids.label}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={ids.list}
          aria-activedescendant={searchable ? undefined : activeId}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          aria-required={required || undefined}
          disabled={disabled}
          onClick={() => (open ? close(false) : openPanel())}
          onKeyDown={searchable && open ? undefined : onKey}
        >
          <span className="dd-value" data-empty={labels.length === 0}>{display}</span>
          {multiple && labels.length > 0 && <span className="dd-count">{labels.length}</span>}
          <span className="toggle-chip" aria-hidden>
            <ChevronDown />
          </span>
        </button>

        {open && (
          <div className="dd-panel" data-side={side} data-scroll-tone={dark ? 'dark' : undefined}>
            {searchable && (
              <div className="dd-search">
                <Search aria-hidden />
                <input
                  ref={searchRef}
                  type="text"
                  role="combobox"
                  aria-label={`Filter ${label.toLowerCase()}`}
                  aria-controls={ids.list}
                  aria-expanded
                  aria-autocomplete="list"
                  aria-activedescendant={activeId}
                  placeholder="Type to filter"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setActive(0) }}
                  onKeyDown={onKey}
                />
              </div>
            )}
            <div ref={listRef} id={ids.list} role="listbox" aria-labelledby={ids.label} aria-multiselectable={multiple || undefined} className="dd-list scroll-thin">
              {visible.length === 0 && <div className="dd-empty">Nothing matches “{query}”.</div>}
              {visible.map((o, i) => {
                const header = o.group && o.group !== lastGroup ? o.group : null
                // Ungrouped options after a group (e.g. "Something else") sit below a hairline, not inside it.
                const divider = !o.group && Boolean(lastGroup)
                lastGroup = o.group
                const isSel = current.includes(o.value)
                return (
                  <div key={o.value} role="presentation">
                    {header && <div className="dd-group caps-micro" role="presentation">{header}</div>}
                    {divider && <div className="dd-divider" role="presentation" />}
                    <div
                      id={ids.opt(i)}
                      role="option"
                      aria-selected={isSel}
                      aria-disabled={o.disabled || undefined}
                      data-active={i === active}
                      className="dd-option"
                      onPointerMove={() => !o.disabled && setActive(i)}
                      onPointerDown={(e) => e.preventDefault()}
                      onClick={() => choose(i)}
                    >
                      {multiple && <span className="check" data-checked={isSel} style={isSel ? { background: 'var(--ink-900)' } : undefined} aria-hidden>{isSel && <Check size={12} strokeWidth={3} color="var(--accent)" />}</span>}
                      <span>{o.label}</span>
                      {o.hint && <span className="dd-hint">{o.hint}</span>}
                      {!multiple && isSel && <span className="dd-tick" aria-hidden><Check /></span>}
                    </div>
                  </div>
                )
              })}
            </div>
            {multiple && (
              <div className="dd-foot">
                <span className="caps-micro muted">{labels.length} selected</span>
                <span className="flex gap-1">
                  <button type="button" className="btn btn--outline btn--sm btn--bare" onClick={() => commit([])}>Clear</button>
                  <button type="button" className="btn btn--ink btn--sm btn--bare" onClick={() => close(true)}>Done</button>
                </span>
              </div>
            )}
          </div>
        )}
      </div>
      {name && (multiple ? current.map((v) => <input key={v} type="hidden" name={name} value={v} />) : <input type="hidden" name={name} value={current[0] ?? ''} />)}
      {hint && !error && <span id={ids.hint} className="field-hint">{hint}</span>}
      {error && (
        <span id={ids.err} className="field-error">
          <AlertCircle aria-hidden /> {error}
        </span>
      )}
    </div>
  )
}
