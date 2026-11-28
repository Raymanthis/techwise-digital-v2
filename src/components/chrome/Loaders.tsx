'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'

const RM = '(prefers-reduced-motion: reduce)'
const subRM = (cb: () => void) => {
  const m = window.matchMedia(RM)
  m.addEventListener('change', cb)
  return () => m.removeEventListener('change', cb)
}

import { LogoMark } from '@/components/brand/Logo'

/**
 * First-load screen: the W draws stroke by stroke (accent upstroke last), the wordmark types in behind a caret,
 * then the screen lifts. First visit only, < 2 s, skippable, CMS switch (wired later). `inline` = style guide demo.
 */
export function FirstLoad({ inline = false, onDone }: { inline?: boolean; onDone?: () => void }) {
  const [phase, setPhase] = useState<'draw' | 'type' | 'lift' | 'gone'>('draw')
  const word = 'TechWise Digital'
  const [typed, setChars] = useState(0)
  const reduce = useSyncExternalStore(subRM, () => window.matchMedia(RM).matches, () => false)
  const chars = reduce ? word.length : typed

  useEffect(() => {
    const t = setTimeout(() => setPhase(reduce ? 'lift' : 'type'), reduce ? 600 : 620)
    return () => clearTimeout(t)
  }, [reduce])

  useEffect(() => {
    if (phase !== 'type') return
    if (chars >= word.length) {
      const t = setTimeout(() => setPhase('lift'), 380)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setChars((c) => c + 1), 38)
    return () => clearTimeout(t)
  }, [phase, chars])

  useEffect(() => {
    if (phase !== 'lift') return
    const t = setTimeout(() => {
      setPhase('gone')
      onDone?.()
    }, 420)
    return () => clearTimeout(t)
  }, [phase, onDone])

  if (phase === 'gone' && !inline) return null

  return (
    <div
      className={`${inline ? 'absolute' : 'fixed'} inset-0 z-[80] surface-ink-950 grid place-items-center first-load`}
      data-phase={phase}
      aria-hidden
    >
      <div className="flex items-center gap-4">
        <span className="fl-mark"><LogoMark size={56} /></span>
        <span className="font-display text-[28px] tracking-[-0.025em] whitespace-nowrap">
          <span style={{ fontWeight: 620 }}>{word.slice(0, Math.min(chars, 8))}</span>
          <span className="text-on-dark-muted" style={{ fontWeight: 420 }}>{word.slice(8, chars)}</span>
          <span className="fl-caret" />
        </span>
      </div>
      <button type="button" tabIndex={-1} className="absolute bottom-6 right-6 caps-micro text-on-dark-muted hover:text-on-dark" onClick={() => setPhase('lift')}>
        Skip
      </button>
    </div>
  )
}

/** Navigation preloader: a 2 px accent bar + three squares and the destination name. Only for loads over ~300 ms. */
export function NavLoader({ destination, progress = 0.62, inline = false }: { destination: string; progress?: number; inline?: boolean }) {
  return (
    <div className={`${inline ? 'absolute' : 'fixed'} inset-x-0 top-0 z-[70] pointer-events-none`} role="status" aria-live="polite">
      <div className="progress-bar" style={{ transform: `scaleX(${progress})`, transition: 'transform 600ms var(--ease-out)' }} />
      <div className={`${inline ? 'absolute' : 'fixed'} left-4 bottom-4 surface-ink flex items-center gap-3 h-9 px-3 rounded-xs`} style={inline ? { top: 'auto', bottom: 16 } : undefined}>
        <span className="pix-loader" aria-hidden><i /><i /><i /></span>
        <span className="caps-micro">Loading — {destination}</span>
      </div>
    </div>
  )
}
