'use client'

import { Cookie, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

import { Button } from '@/components/ui/Button'

type Category = { key: string; title: string; line: string; locked?: boolean }
const CATEGORIES: Category[] = [
  { key: 'necessary', title: 'Strictly necessary', line: 'Keep the site secure, remember your cookie choice and make bookings work. Always on.', locked: true },
  { key: 'analytics', title: 'Analytics', line: 'Anonymous counts of which pages are read, so we can improve them. Nothing loads until you agree.' },
  { key: 'media', title: 'Embeds and media', line: 'Videos and the booking calendar from other services, which may set their own cookies.' },
  { key: 'marketing', title: 'Marketing', line: 'Measures whether our LinkedIn adverts bring people here. Off unless you turn it on.' },
]

/** First-visit notice + designed preferences panel. `inline` renders both in place for the style guide. */
export function CookieConsent({ inline = false, startWith = 'banner' }: { inline?: boolean; startWith?: 'banner' | 'prefs' }) {
  const [view, setView] = useState<'banner' | 'prefs' | null>(startWith)
  const [choice, setChoice] = useState<Record<string, boolean>>({ necessary: true, analytics: false, media: false, marketing: false })
  const id = useId()
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (view === 'prefs' && !inline) panel.current?.querySelector<HTMLElement>('button')?.focus()
  }, [view, inline])

  const save = (next: Record<string, boolean>) => {
    setChoice(next)
    try {
      localStorage.setItem('tw-consent', JSON.stringify({ ...next, at: new Date().toISOString() }))
    } catch {}
    setView(inline ? startWith : null)
  }
  const all = (v: boolean) => Object.fromEntries(CATEGORIES.map((c) => [c.key, c.locked ? true : v]))

  if (!view) return null

  if (view === 'banner') {
    return (
      <div role="region" aria-label="Cookie notice" className={`${inline ? 'relative' : 'fixed bottom-4 left-4 z-50'} surface-ink w-[min(440px,calc(100vw-2rem))] max-w-full rounded-xs p-6 border hairline`}>
        <div className="flex items-start gap-3">
          <span className="icon-tile shrink-0" aria-hidden><Cookie /></span>
          <div>
            <p className="font-display text-h4">Cookies, briefly.</p>
            <p className="mt-2 text-[14px] text-on-dark-muted leading-relaxed">
              We use a few to run the site. With your OK we’d also count visits to improve our pages. Nothing optional loads until you choose.
            </p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Button variant="ghost" size="sm" bare className="justify-center" onClick={() => save(all(false))}>Reject all</Button>
          <Button size="sm" bare className="justify-center" onClick={() => save(all(true))}>Accept all</Button>
        </div>
        <button type="button" className="mt-3 action-link text-on-dark-muted hover:text-on-dark" onClick={() => setView('prefs')}>
          <span>Choose cookies</span>
        </button>
      </div>
    )
  }

  return (
    <div className={inline ? 'relative' : 'fixed inset-0 z-50 grid place-items-center p-4'} style={inline ? undefined : { background: 'color-mix(in srgb, var(--ink-950) 60%, transparent)' }}>
      <div ref={panel} role="dialog" aria-modal={inline ? undefined : true} aria-labelledby={`${id}-t`} className="surface-paper w-[min(560px,100%)] max-h-[min(640px,90vh)] flex flex-col rounded-xs border border-ink-900">
        <div className="flex items-center justify-between gap-4 px-6 h-16 border-b hairline">
          <p id={`${id}-t`} className="font-display text-h4">Cookie settings</p>
          <button type="button" className="sq-btn" aria-label="Close cookie settings" onClick={() => setView(inline ? 'prefs' : 'banner')}><X /></button>
        </div>
        <div className="overflow-y-auto scroll-thin px-6">
          {CATEGORIES.map((c) => (
            <div key={c.key} className="py-5 border-b hairline last:border-0 flex items-start justify-between gap-6">
              <div>
                <p id={`${id}-${c.key}`} className="font-medium text-[15px]">{c.title}</p>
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
          <Button variant="outline" size="sm" bare className="justify-center" onClick={() => save(all(false))}>Reject all</Button>
          <Button variant="ink" size="sm" bare className="justify-center" onClick={() => save(choice)}>Save choices</Button>
          <Button size="sm" bare className="justify-center" onClick={() => save(all(true))}>Accept all</Button>
        </div>
      </div>
    </div>
  )
}
