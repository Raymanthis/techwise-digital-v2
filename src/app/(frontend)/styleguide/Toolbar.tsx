'use client'

import { SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useState, useSyncExternalStore } from 'react'

const PALETTES = [
  { key: 'volt', label: 'Volt', swatch: ['#15180E', '#F0ECE4', '#D6F83A'] },
  { key: 'signal', label: 'Signal', swatch: ['#0C181A', '#ECEFEC', '#4FF0D4'] },
  { key: 'iris', label: 'Iris', swatch: ['#14121C', '#EFEDE9', '#C9BCFF'] },
]
const TYPES = [
  { key: 'funnel', label: 'Funnel' },
  { key: 'mona', label: 'Mona Sans' },
]

/* Palette + heading-face store: URL param (for screenshots) > localStorage > default. */
const EVT = 'sg-options'
function readOpt(key: 'palette' | 'type', fallback: string) {
  const fromUrl = new URLSearchParams(location.search).get(key)
  return fromUrl ?? localStorage.getItem(`sg-${key}`) ?? fallback
}
function writeOpt(key: 'palette' | 'type', value: string) {
  localStorage.setItem(`sg-${key}`, value)
  const url = new URL(location.href)
  if (url.searchParams.has(key)) {
    url.searchParams.set(key, value)
    history.replaceState(null, '', url)
  }
  window.dispatchEvent(new Event(EVT))
}
const subscribe = (cb: () => void) => {
  window.addEventListener(EVT, cb)
  return () => window.removeEventListener(EVT, cb)
}
export function usePalette() {
  return useSyncExternalStore(subscribe, () => readOpt('palette', 'volt'), () => 'volt')
}
function useType() {
  return useSyncExternalStore(subscribe, () => readOpt('type', 'funnel'), () => 'funnel')
}

/** G2 switches: palette and heading face. Applied to <html> so scrollbars and the page follow. */
export function Toolbar() {
  const palette = usePalette()
  const type = useType()
  const setPalette = (v: string) => writeOpt('palette', v)
  const setType = (v: string) => writeOpt('type', v)

  const [open, setOpen] = useState(true)
  const hidden = useSyncExternalStore(subscribe, () => new URLSearchParams(location.search).get('toolbar') === 'off', () => false)

  useEffect(() => {
    document.documentElement.dataset.palette = palette
    document.documentElement.dataset.type = type
  }, [palette, type])

  if (hidden) return null
  if (!open) {
    return (
      <button type="button" className="fixed bottom-4 right-4 z-[90] btn btn--ink btn--sm" onClick={() => setOpen(true)}>
        <span>Palette · {palette}</span>
        <span className="prompt" aria-hidden><SlidersHorizontal size={13} /></span>
      </button>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-[90] surface-ink border hairline rounded-xs p-3 grid gap-3 w-[372px]" role="group" aria-label="Style guide options">
      <button type="button" className="absolute right-2 top-2 sq-btn" style={{ width: 26, height: 26 }} aria-label="Collapse options" onClick={() => setOpen(false)}><X /></button>
      <div>
        <p className="caps-micro muted mb-2">Palette</p>
        <div className="seg w-full" role="radiogroup" aria-label="Palette">
          {PALETTES.map((p) => (
            <button key={p.key} type="button" role="radio" aria-checked={palette === p.key} aria-pressed={palette === p.key} className="seg-btn flex-1 justify-center !px-2" onClick={() => setPalette(p.key)}>
              <span className="flex" aria-hidden>
                {p.swatch.map((c) => (
                  <span key={c} className="w-2.5 h-2.5" style={{ background: c, boxShadow: 'inset 0 0 0 1px rgb(255 255 255 / .15)' }} />
                ))}
              </span>
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="caps-micro muted mb-2">Heading face</p>
        <div className="seg w-full" role="radiogroup" aria-label="Heading face">
          {TYPES.map((t) => (
            <button key={t.key} type="button" role="radio" aria-checked={type === t.key} aria-pressed={type === t.key} className="seg-btn flex-1 justify-center" onClick={() => setType(t.key)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Live contrast table for the current palette. */
export function ContrastTable({ rows }: { rows: { palette: string; label: string; fg: string; bg: string; ratio: number; min: number; ok: boolean }[] }) {
  const palette = usePalette()
  return (
    <table className="tiers text-[14px]">
      <thead>
        <tr>
          <th className="caps-micro">Pair ({palette})</th>
          <th className="caps-micro">Sample</th>
          <th className="caps-micro">Ratio</th>
          <th className="caps-micro">Min</th>
        </tr>
      </thead>
      <tbody>
        {rows
          .filter((r) => r.palette === palette)
          .map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>
                <span className="inline-flex items-center px-2.5 h-7 rounded-xs text-[13px] font-semibold" style={{ color: `var(--${r.fg}, var(--color-${r.fg}))`, background: `var(--${r.bg}, var(--color-${r.bg}))`, boxShadow: 'inset 0 0 0 1px var(--line)' }}>
                  Aa ■
                </span>
              </td>
              <td className="tabular-nums font-medium">{r.ratio.toFixed(2)}</td>
              <td className="tabular-nums muted">{r.min}</td>
            </tr>
          ))}
      </tbody>
    </table>
  )
}
