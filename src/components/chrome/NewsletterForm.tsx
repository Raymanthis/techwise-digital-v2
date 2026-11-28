'use client'

import { Check } from 'lucide-react'
import { useId, useState } from 'react'

import { Prompt } from '@/components/ui/Button'

/** Footer newsletter: email + a separate, unticked consent box (PRD §10). Wiring to the client's tool comes later. */
export function NewsletterForm() {
  const id = useId()
  const [done, setDone] = useState(false)
  if (done) {
    return (
      <div className="toast" role="status">
        <span className="icon-tile" aria-hidden><Check /></span>
        Thanks — check your inbox to confirm your subscription.
      </div>
    )
  }
  return (
    <form
      className="grid gap-3"
      onSubmit={(e) => {
        e.preventDefault()
        setDone(true)
      }}
    >
      <label htmlFor={`${id}-e`} className="sr-only">Email address</label>
      <div className="flex">
        <input id={`${id}-e`} type="email" required autoComplete="email" placeholder="Your work email" className="input flex-1" style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }} />
        <button type="submit" className="btn btn--primary" style={{ height: 'var(--control-field)', borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}>
          <span>Subscribe</span>
          <Prompt />
        </button>
      </div>
      <label className="check-row text-[13px] text-on-dark-muted">
        <input type="checkbox" className="check" required style={{ borderColor: 'var(--on-dark-muted)', background: 'transparent' }} />
        <span>
          I agree to receive the TechWise newsletter and can unsubscribe at any time. See our{' '}
          <a href="/privacy" className="prose-link text-on-dark">privacy notice</a>.
        </span>
      </label>
    </form>
  )
}
