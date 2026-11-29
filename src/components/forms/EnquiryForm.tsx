'use client'

import { AlertCircle, Check } from 'lucide-react'
import Link from 'next/link'
import { startTransition, useActionState, useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from 'react'

import { Prompt } from '@/components/ui/Button'
import { TextArea, TextField } from '@/components/ui/Field'
import { Select, type SelectOption } from '@/components/ui/Select'
import { submitEnquiry } from '@/lib/forms/enquiry'
import type { EnquiryState } from '@/lib/forms/core'
import type { EnquiryErrorCode, EnquiryField } from '@/lib/forms/schema'

/** The form's words, from Site copy → Enquiry form. Anything missing leaves its element out. */
export type EnquiryCopy = {
  nameLabel?: string
  companyLabel?: string
  emailLabel?: string
  phoneLabel?: string
  interestLabel?: string
  interestPlaceholder?: string
  messageLabel?: string
  messagePlaceholder?: string
  optional?: string
  consent?: string
  privacyLabel?: string
  privacyHref?: string
  button?: string
  sending?: string
  successHeading?: string
  successBody?: string
  errors: Partial<Record<EnquiryErrorCode | 'rate' | 'server', string>>
}

const INITIAL: EnquiryState = { status: 'idle' }
const noop = () => () => {}
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function Consent({ copy }: { copy: EnquiryCopy }) {
  const [before, after] = (copy.consent ?? '').split('{privacy}')
  if (after === undefined || !copy.privacyLabel || !copy.privacyHref) return <>{(copy.consent ?? '').replace('{privacy}', copy.privacyLabel ?? '')}</>
  return (
    <>
      {before}
      <Link href={copy.privacyHref} className="prose-link">
        {copy.privacyLabel}
      </Link>
      {after}
    </>
  )
}

/**
 * The enquiry form (PRD §10): name, company, email, phone, what it's about (the custom Select, grouped, with the
 * page's own service chosen), message and a separate, unticked consent box. Posts to the `submitEnquiry` server
 * action. Errors appear under their fields and focus moves to the first one; a problem with the whole form sits
 * above the button; success replaces the form with a status panel that takes focus.
 *
 * Spam guards: a `website` honeypot hidden from people, and `startedAt` set once the form has hydrated — the
 * button stays disabled until then, so nobody is silently dropped as "too quick". Links with `data-engagement`
 * (the service page's "ways to work with us") note the chosen option above the form and in `pageUrl`; the
 * visitor's message is never touched.
 */
export function EnquiryForm({ copy, options, defaultInterest }: { copy: EnquiryCopy; options: SelectOption[]; defaultInterest?: string }) {
  const [state, formAction, pending] = useActionState(submitEnquiry, INITIAL)
  // True once hydrated (false in the server HTML): the button waits for it, so `startedAt` is always set.
  const ready = useSyncExternalStore(noop, () => true, () => false)
  const [option, setOption] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const startedRef = useRef<HTMLInputElement>(null)
  const pageRef = useRef<HTMLInputElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)
  const formErrorId = useId()

  // On mount the clock starts and the page address is noted.
  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now())
    if (pageRef.current) pageRef.current.value = window.location.pathname
  }, [])

  // "Ways to work with us" buttons: remember which option was picked.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest<HTMLElement>('[data-engagement]')
      if (a?.dataset.engagement) setOption(a.dataset.engagement)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // After a reply: focus the success panel, or the first field with a problem.
  useEffect(() => {
    if (state.status === 'ok') doneRef.current?.focus()
    if (state.status === 'error' && state.errors) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [state])

  if (state.status === 'ok') {
    return (
      <div ref={doneRef} role="status" tabIndex={-1} className="enquiry-done">
        <span className="icon-tile icon-tile--lg" aria-hidden>
          <Check />
        </span>
        {copy.successHeading && <h3 className="text-h3">{copy.successHeading}</h3>}
        {copy.successBody && <p className="muted max-w-[44ch]">{copy.successBody}</p>}
      </div>
    )
  }

  const err = (f: EnquiryField) => {
    const code = state.status === 'error' ? state.errors?.[f] : undefined
    return code ? (copy.errors[code] ?? copy.errors.invalid) : undefined
  }
  const formError = state.status === 'error' && state.formError ? copy.errors[state.formError] : undefined

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!ready || pending) return
    const data = new FormData(e.currentTarget)
    if (option) data.set('pageUrl', `${window.location.pathname}?option=${slugify(option)}`)
    // Dispatched by hand so React does not reset the fields when the reply has errors.
    startTransition(() => formAction(data))
  }

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate className="grid gap-6">
      {option && (
        <p>
          <span className="tag tag--ink">{option}</span>
        </p>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        {copy.nameLabel && <TextField label={copy.nameLabel} name="name" autoComplete="name" required maxLength={120} error={err('name')} />}
        {copy.companyLabel && <TextField label={copy.companyLabel} name="company" autoComplete="organization" maxLength={120} optional={copy.optional ?? false} error={err('company')} />}
        {copy.emailLabel && <TextField label={copy.emailLabel} name="email" type="email" autoComplete="email" required maxLength={200} error={err('email')} />}
        {copy.phoneLabel && <TextField label={copy.phoneLabel} name="phone" type="tel" autoComplete="tel" maxLength={40} optional={copy.optional ?? false} error={err('phone')} />}
      </div>
      {copy.interestLabel && options.length > 0 && (
        <Select
          label={copy.interestLabel}
          name="interest"
          options={options}
          defaultValue={defaultInterest}
          placeholder={copy.interestPlaceholder}
          optionalLabel={copy.optional ?? false}
          error={err('interest')}
        />
      )}
      {copy.messageLabel && <TextArea label={copy.messageLabel} name="message" placeholder={copy.messagePlaceholder} required rows={5} maxLength={4000} error={err('message')} />}

      {copy.consent && (
        <div className="grid gap-2">
          <label className="check-row text-[14px] leading-snug">
            <input
              type="checkbox"
              name="consent"
              className="check"
              required
              aria-invalid={err('consent') ? true : undefined}
              aria-describedby={err('consent') ? `${formErrorId}-consent` : undefined}
            />
            <span className="muted">
              <Consent copy={copy} />
            </span>
          </label>
          {err('consent') && (
            <span id={`${formErrorId}-consent`} className="field-error pl-[30px]">
              <AlertCircle aria-hidden /> {err('consent')}
            </span>
          )}
        </div>
      )}

      {/* Spam guards: people never see or reach the honeypot. */}
      <div className="hp" aria-hidden>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      {/* No value prop: React would write it back on every render. The mount effect fills them in. */}
      <input ref={startedRef} type="hidden" name="startedAt" />
      <input ref={pageRef} type="hidden" name="pageUrl" />

      {formError && (
        <p id={formErrorId} role="alert" className="enquiry-alert">
          <AlertCircle aria-hidden /> {formError}
        </p>
      )}
      {copy.button && (
        <div>
          <button
            type="submit"
            className={`btn btn--primary btn--lg ${pending ? 'is-loading' : ''}`}
            disabled={!ready}
            aria-busy={pending || undefined}
            aria-describedby={formError ? formErrorId : undefined}
          >
            <span>{pending && copy.sending ? copy.sending : copy.button}</span>
            <Prompt />
          </button>
        </div>
      )}
    </form>
  )
}
