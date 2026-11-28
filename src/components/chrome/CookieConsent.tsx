'use client'

import { Cookie, X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react'

import { Button } from '@/components/ui/Button'

type Category = { key: string; title: string; line: string; locked?: boolean }
const CATEGORIES: Category[] = [
  { key: 'necessary', title: 'Strictly necessary', line: 'Keep the site secure, remember your cookie choice and make bookings work. Always on.', locked: true },
  { key: 'analytics', title: 'Analytics', line: 'Anonymous counts of which pages are read, so we can improve them. Nothing loads until you agree.' },
  { key: 'media', title: 'Embeds and media', line: 'Videos and the booking calendar from other services, which may set their own cookies.' },
  { key: 'marketing', title: 'Marketing', line: 'Measures whether our LinkedIn adverts bring people here. Off unless you turn it on.' },
]

/** Where the choice is kept: one flag per category plus the moment it was made. */
export const CONSENT_KEY = 'tw-consent'
/** Fired on window to reopen the settings (the footer's "Manage cookies" link). */
const MANAGE_EVENT = 'tw:manage-cookies'
/** Fired on window after a choice is saved, with the choice as `detail`, so optional scripts can start. */
export const CONSENT_EVENT = 'tw:consent'

type Choice = Record<string, boolean>
const DEFAULT_CHOICE: Choice = { necessary: true, analytics: false, media: false, marketing: false }

function readStored(): Choice | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Record<string, unknown>
    if (typeof parsed.at !== 'string') return null
    return Object.fromEntries(CATEGORIES.map((c) => [c.key, c.locked ? true : parsed[c.key] === true]))
  } catch {
    return null
  }
}

/** A button that reopens the cookie settings from anywhere on the page. */
export function ManageCookiesButton({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(MANAGE_EVENT))}>
      {children}
    </button>
  )
}

/**
 * First-visit notice and the preferences panel. On the site it shows the notice only while no choice is stored,
 * and "Manage cookies" reopens the panel with the stored choice. `inline` renders both in place for the style guide.
 */
export function CookieConsent({ inline = false, startWith = 'banner' }: { inline?: boolean; startWith?: 'banner' | 'prefs' }) {
  const [view, setView] = useState<'banner' | 'prefs' | null>(inline ? startWith : null)
  const [choice, setChoice] = useState<Choice>(DEFAULT_CHOICE)
  const [hasStored, setHasStored] = useState(false)
  const id = useId()
  const panel = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (inline) return
    const stored = readStored()
    // Reading the browser's storage can only happen after mount; the server always renders nothing here.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (stored) {
      setChoice(stored)
      setHasStored(true)
    } else {
      setView('banner')
    }
    /* eslint-enable react-hooks/set-state-in-effect */
    const open = () => {
      returnFocus.current = document.activeElement as HTMLElement | null
      setChoice(readStored() ?? DEFAULT_CHOICE)
      setView('prefs')
    }
    window.addEventListener(MANAGE_EVENT, open)
    return () => window.removeEventListener(MANAGE_EVENT, open)
  }, [inline])

  const closePrefs = useCallback(() => {
    setView(inline ? 'prefs' : hasStored ? null : 'banner')
    returnFocus.current?.focus()
  }, [inline, hasStored])

  useEffect(() => {
    if (view !== 'prefs' || inline) return
    const el = panel.current
    el?.querySelector<HTMLElement>('button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closePrefs()
        return
      }
      if (e.key !== 'Tab' || !el) return
      const f = [...el.querySelectorAll<HTMLElement>('button')]
      if (!f.length) return
      if (e.shiftKey && document.activeElement === f[0]) {
        e.preventDefault()
        f[f.length - 1].focus()
      } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
        e.preventDefault()
        f[0].focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [view, inline, closePrefs])

  const save = (next: Choice) => {
    setChoice(next)
    if (!inline) {
      try {
        localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...next, at: new Date().toISOString() }))
      } catch {}
      window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: next }))
      setHasStored(true)
      returnFocus.current?.focus()
    }
    setView(inline ? startWith : null)
  }
  const all = (v: boolean) => Object.fromEntries(CATEGORIES.map((c) => [c.key, c.locked ? true : v]))

  if (!view) return null

  if (view === 'banner') {
    return (
      <div role="region" aria-label="Cookie notice" className={`${inline ? 'relative' : 'fixed bottom-4 left-4 z-50'} surface-ink w-[min(440px,calc(100vw-2rem))] max-w-full rounded-xs p-6 border hairline`}>
        <div className="flex items-start gap-3">
          <span className="icon-tile shrink-0" aria-hidden>
            <Cookie />
          </span>
          <div>
            <p className="font-display text-h4">Cookies, briefly.</p>
            <p className="mt-2 text-[14px] text-on-dark-muted leading-relaxed">
              We use a few to run the site. With your OK we’d also count visits to improve our pages. Nothing optional loads until you choose.
            </p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Button variant="ghost" size="sm" bare className="justify-center" onClick={() => save(all(false))}>
            Reject all
          </Button>
          <Button size="sm" bare className="justify-center" onClick={() => save(all(true))}>
            Accept all
          </Button>
        </div>
        <button
          type="button"
          className="mt-3 action-link text-on-dark-muted hover:text-on-dark"
          onClick={() => {
            returnFocus.current = document.activeElement as HTMLElement | null
            setView('prefs')
          }}
        >
          <span>Choose cookies</span>
        </button>
      </div>
    )
  }

  return (
    <div className={inline ? 'relative' : 'fixed inset-0 z-50 grid place-items-center p-4'} style={inline ? undefined : { background: 'color-mix(in srgb, var(--ink-950) 60%, transparent)' }}>
      <div ref={panel} role="dialog" aria-modal={inline ? undefined : true} aria-labelledby={`${id}-t`} className="surface-paper w-[min(560px,100%)] max-h-[min(640px,90vh)] flex flex-col rounded-xs border border-ink-900">
        <div className="flex items-center justify-between gap-4 px-6 h-16 border-b hairline">
          <p id={`${id}-t`} className="font-display text-h4">
            Cookie settings
          </p>
          <button type="button" className="sq-btn" aria-label="Close cookie settings" onClick={closePrefs}>
            <X />
          </button>
        </div>
        <div className="overflow-y-auto scroll-thin px-6">
          {CATEGORIES.map((c) => (
            <div key={c.key} className="py-5 border-b hairline last:border-0 flex items-start justify-between gap-6">
              <div>
                <p id={`${id}-${c.key}`} className="font-medium text-[15px]">
                  {c.title}
                </p>
                <p className="field-hint mt-1">{c.line}</p>
              </div>
              {c.locked ? (
                <span className="tag tag--ink shrink-0">Always on</span>
              ) : (
                <button
                  type="button"
                  role="switch"
                  className="switch shrink-0"
                  aria-labelledby={`${id}-${c.key}`}
                  aria-checked={choice[c.key]}
                  onClick={() => setChoice((s) => ({ ...s, [c.key]: !s[c.key] }))}
                />
              )}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 p-4 border-t hairline">
          <Button variant="outline" size="sm" bare className="justify-center" onClick={() => save(all(false))}>
            Reject all
          </Button>
          <Button variant="ink" size="sm" bare className="justify-center" onClick={() => save(choice)}>
            Save choices
          </Button>
          <Button size="sm" bare className="justify-center" onClick={() => save(all(true))}>
            Accept all
          </Button>
        </div>
      </div>
    </div>
  )
}
