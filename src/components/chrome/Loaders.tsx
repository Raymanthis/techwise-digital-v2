'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { LogoMark } from '@/components/brand/Logo'

import { FIRST_LOAD_KEY } from './prepaint'

const RM = '(prefers-reduced-motion: reduce)'
const subRM = (cb: () => void) => {
  const m = window.matchMedia(RM)
  m.addEventListener('change', cb)
  return () => m.removeEventListener('change', cb)
}

/**
 * First-load screen: the W draws stroke by stroke (accent upstroke last), the wordmark types in behind a caret,
 * then the screen lifts. Under 2 s, skippable. On the site it is server-rendered but hidden by CSS unless the
 * pre-paint script chose to play it, and CSS lifts it at 1.9 s even if the page is slow to start. `inline` is the
 * style guide demo.
 */
export function FirstLoad({ skipLabel, inline = false, onDone }: { skipLabel?: string; inline?: boolean; onDone?: () => void }) {
  const [phase, setPhase] = useState<'draw' | 'type' | 'lift' | 'gone'>('draw')
  const word = 'TechWise Digital'
  const [typed, setChars] = useState(0)
  const reduce = useSyncExternalStore(subRM, () => window.matchMedia(RM).matches, () => false)
  const chars = reduce ? word.length : typed

  useEffect(() => {
    if (inline) return
    const html = document.documentElement
    if (html.getAttribute('data-first-load') !== 'play') {
      // Decided before paint: not this time. Drop the hidden overlay.
      setPhase('gone') // eslint-disable-line react-hooks/set-state-in-effect
      return
    }
    try {
      sessionStorage.setItem(FIRST_LOAD_KEY, '1')
    } catch {}
  }, [inline])

  useEffect(() => {
    if (phase !== 'draw') return
    const t = setTimeout(() => setPhase(reduce ? 'lift' : 'type'), reduce ? 600 : 620)
    return () => clearTimeout(t)
  }, [reduce, phase])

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
      if (!inline) document.documentElement.setAttribute('data-first-load', 'done')
      onDone?.()
    }, 420)
    return () => clearTimeout(t)
  }, [phase, onDone, inline])

  if (phase === 'gone' && !inline) return null

  return (
    <div className={`${inline ? 'absolute' : 'fixed is-site'} inset-0 z-[80] surface-ink-950 grid place-items-center first-load`} data-phase={phase} aria-hidden>
      <div className="flex items-center gap-4">
        <span className="fl-mark">
          <LogoMark size={56} />
        </span>
        <span className="font-display text-[28px] tracking-[-0.025em] whitespace-nowrap">
          <span style={{ fontWeight: 620 }}>{word.slice(0, Math.min(chars, 8))}</span>
          <span className="text-on-dark-muted" style={{ fontWeight: 420 }}>
            {word.slice(8, chars)}
          </span>
          <span className="fl-caret" />
        </span>
      </div>
      {skipLabel && (
        <button type="button" tabIndex={-1} className="absolute bottom-6 right-6 caps-micro text-on-dark-muted hover:text-on-dark" onClick={() => setPhase('lift')}>
          {skipLabel}
        </button>
      )}
    </div>
  )
}

/** Navigation preloader: a 2 px accent bar + three squares and the destination name. */
export function NavLoader({ destination, label, progress = 0.62, inline = false }: { destination: string; label?: string; progress?: number; inline?: boolean }) {
  return (
    <div className={`${inline ? 'absolute' : 'fixed'} inset-x-0 top-0 z-[70] pointer-events-none`} role="status" aria-live="polite">
      <div className="progress-bar" style={{ transform: `scaleX(${progress})`, transition: 'transform 600ms var(--ease-out)' }} />
      <div className={`${inline ? 'absolute' : 'fixed'} left-4 bottom-4 surface-ink flex items-center gap-3 h-9 px-3 rounded-xs`} style={inline ? { top: 'auto', bottom: 16 } : undefined}>
        <span className="pix-loader" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="caps-micro">{label ? `${label} — ${destination}` : destination}</span>
      </div>
    </div>
  )
}

const linkName = (a: HTMLAnchorElement): string => {
  const raw = a.dataset.navName || a.getAttribute('aria-label') || a.textContent || ''
  const name = raw.replace(/\s+/g, ' ').trim()
  return name.length > 42 ? `${name.slice(0, 40).trim()}…` : name
}

/**
 * Site-wide navigation behaviour:
 * - a click on an internal link starts a 300 ms timer; if the new page has not arrived by then, the NavLoader
 *   shows with the link's name (`data-nav-name`, else its label);
 * - when the page changes it lands at the top and focus moves to the new `<h1>`, so keyboard and screen-reader
 *   users start at the page's title.
 */
export function NavProgress({ label }: { label?: string }) {
  const pathname = usePathname()
  const [pending, setPending] = useState<string | null>(null)
  const [progress, setProgress] = useState(0.2)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  // The path last landed on. Compared, not counted, so React's development double-run of effects is harmless.
  const landed = useRef(pathname)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a')
      if (!a || !a.href || a.target === '_blank' || a.hasAttribute('download')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || url.pathname.startsWith('/admin') || url.pathname.startsWith('/api')) return
      if (url.pathname === location.pathname && url.search === location.search) return
      if (document.documentElement.getAttribute('data-preloader') === 'off') return
      const name = linkName(a)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => {
        setProgress(0.2)
        setPending(name || url.pathname)
        requestAnimationFrame(() => setProgress(0.72))
      }, 300)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current)
    setPending(null) // eslint-disable-line react-hooks/set-state-in-effect
    if (landed.current === pathname) return
    landed.current = pathname
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
    const h1 = document.querySelector<HTMLElement>('main h1')
    if (h1) {
      if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1')
      h1.focus({ preventScroll: true })
    }
  }, [pathname])

  return pending ? <NavLoader destination={pending} label={label} progress={progress} /> : null
}
