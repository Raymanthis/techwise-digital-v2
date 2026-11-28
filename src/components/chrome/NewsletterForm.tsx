'use client'

import { Check } from 'lucide-react'
import Link from 'next/link'
import { useId, useState } from 'react'

import { Prompt } from '@/components/ui/Button'

/** The form's words, from Site copy. `consent` has a `{privacy}` token where the privacy link goes. */
export type NewsletterCopy = {
  emailLabel?: string
  placeholder?: string
  button?: string
  consent?: string
  privacyLabel?: string
  privacyHref?: string
  success?: string
}

function Consent({ copy }: { copy: NewsletterCopy }) {
  const [before, after] = (copy.consent ?? '').split('{privacy}')
  if (after === undefined || !copy.privacyLabel || !copy.privacyHref) return <>{(copy.consent ?? '').replace('{privacy}', copy.privacyLabel ?? '')}</>
  return (
    <>
      {before}
      <Link href={copy.privacyHref} className="prose-link text-on-dark">
        {copy.privacyLabel}
      </Link>
      {after}
    </>
  )
}

/** Footer newsletter: email + a separate, unticked consent box (PRD §10). Wiring to the client's tool comes later. */
export function NewsletterForm({ copy }: { copy: NewsletterCopy }) {
  const id = useId()
  const [done, setDone] = useState(false)
  if (done) {
    return (
      <div className="toast" role="status">
        <span className="icon-tile" aria-hidden>
          <Check />
        </span>
        {copy.success}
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
      {copy.emailLabel && (
        <label htmlFor={`${id}-e`} className="sr-only">
          {copy.emailLabel}
        </label>
      )}
      <div className="flex">
        <input
          id={`${id}-e`}
          type="email"
          required
          autoComplete="email"
          placeholder={copy.placeholder}
          aria-label={copy.emailLabel ? undefined : copy.placeholder}
          className="input flex-1 min-w-0"
          style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
        />
        <button type="submit" className="btn btn--primary" style={{ height: 'var(--control-field)', borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}>
          <span>{copy.button}</span>
          <Prompt />
        </button>
      </div>
      {copy.consent && (
        <label className="check-row text-[13px] text-on-dark-muted">
          <input type="checkbox" className="check" required style={{ borderColor: 'var(--on-dark-muted)', background: 'transparent' }} />
          <span>
            <Consent copy={copy} />
          </span>
        </label>
      )}
    </form>
  )
}
