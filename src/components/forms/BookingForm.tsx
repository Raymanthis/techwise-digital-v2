'use client'

import { AlertCircle, Plus, X } from 'lucide-react'
import Link from 'next/link'
import { startTransition, useActionState, useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from 'react'

import { Prompt } from '@/components/ui/Button'
import { TextField } from '@/components/ui/Field'
import { submitBooking, type BookingState } from '@/lib/booking/actions'
import { MAX_ATTENDEES } from '@/lib/booking/schema'

/** The booking form's words, from the Booking page's "Words: booking form" block. A missing word leaves its element out. */
export type BookingCopy = Record<string, string | undefined>

const INITIAL: BookingState = { status: 'idle' }
const noop = () => () => {}
const fill = (t: string | undefined, values: Record<string, string | number>) => (t ? t.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? '')) : undefined)

/**
 * The booking form (PRD §6.6): the buyer (name, email, phone, optional company, VAT number and an invoice request),
 * one name and email per attendee (up to the seats left), and the training terms. Posts to `submitBooking`, which
 * holds the seats and moves on to payment or the confirmation page. Errors sit under their fields and focus moves
 * to the first one. Spam guards as the enquiry form: a honeypot and a start time set once hydrated.
 */
export function BookingForm({ sessionId, seatsLeft, unitPrice, copy, termsHref }: { sessionId: number; seatsLeft: number; unitPrice?: string; copy: BookingCopy; termsHref: string }) {
  const [state, formAction, pending] = useActionState(submitBooking, INITIAL)
  const ready = useSyncExternalStore(noop, () => true, () => false)
  const [rows, setRows] = useState<number[]>([0])
  const nextRow = useRef(1)
  const formRef = useRef<HTMLFormElement>(null)
  const startedRef = useRef<HTMLInputElement>(null)
  const formErrorId = useId()
  const max = Math.min(MAX_ATTENDEES, seatsLeft)

  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now())
  }, [])

  useEffect(() => {
    if (state.status === 'error' && state.errors) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [state])

  const err = (key: string) => {
    const code = state.status === 'error' ? state.errors?.[key] : undefined
    return code ? (copy[`error_${code}`] ?? copy.error_invalid) : undefined
  }
  const formError =
    state.status === 'error' && state.formError
      ? state.formError === 'seats'
        ? fill(copy.error_seats, { left: state.seatsLeft ?? 0 })
        : copy[`error_${state.formError}`]
      : undefined

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!ready || pending) return
    const data = new FormData(e.currentTarget)
    startTransition(() => formAction(data))
  }

  const [termsBefore, termsAfter] = (copy.terms ?? '').split('{terms}')
  const optional = copy.optional ?? false

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate className="grid gap-10">
      <input type="hidden" name="session" value={sessionId} />
      <fieldset className="grid gap-6">
        {copy.buyerHeading && <legend className="text-h4 mb-6">{copy.buyerHeading}</legend>}
        <div className="grid gap-6 sm:grid-cols-2">
          {copy.nameLabel && <TextField label={copy.nameLabel} name="name" autoComplete="name" required maxLength={120} error={err('name')} />}
          {copy.emailLabel && <TextField label={copy.emailLabel} name="email" type="email" autoComplete="email" required maxLength={200} error={err('email')} />}
          {copy.phoneLabel && <TextField label={copy.phoneLabel} name="phone" type="tel" autoComplete="tel" required maxLength={40} error={err('phone')} />}
          {copy.companyLabel && <TextField label={copy.companyLabel} name="company" autoComplete="organization" maxLength={120} optional={optional} error={err('company')} />}
          {copy.vatLabel && <TextField label={copy.vatLabel} name="vatNumber" maxLength={40} optional={optional} error={err('vatNumber')} />}
        </div>
        {copy.invoiceLabel && (
          <label className="check-row text-[15px]">
            <input type="checkbox" name="invoice" className="check" />
            <span>{copy.invoiceLabel}</span>
          </label>
        )}
      </fieldset>

      <fieldset className="grid gap-6">
        {copy.attendeesHeading && <legend className="text-h4 mb-2">{copy.attendeesHeading}</legend>}
        {copy.attendeesIntro && <p className="muted max-w-[60ch]">{fill(copy.attendeesIntro, { max })}</p>}
        <ol className="grid gap-6">
          {rows.map((row, i) => (
            <li key={row} className="grid gap-4 border-t hairline pt-6">
              <div className="flex items-center justify-between gap-4">
                <p className="caps-micro muted">{fill(copy.attendee, { n: i + 1 })}</p>
                {rows.length > 1 && copy.removeAttendee && (
                  <button type="button" className="btn btn--ghost btn--sm" onClick={() => setRows((r) => r.filter((x) => x !== row))}>
                    <X size={14} aria-hidden /> <span>{fill(copy.removeAttendee, { n: i + 1 })}</span>
                  </button>
                )}
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {copy.attendeeName && <TextField label={copy.attendeeName} name={`attendee.${row}.name`} required maxLength={120} error={err(`attendee.${row}.name`)} />}
                {copy.attendeeEmail && <TextField label={copy.attendeeEmail} name={`attendee.${row}.email`} type="email" required maxLength={200} error={err(`attendee.${row}.email`)} />}
              </div>
            </li>
          ))}
        </ol>
        {rows.length < max && copy.addAttendee && (
          <div>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => {
                const id = nextRow.current++
                setRows((r) => [...r, id])
              }}
            >
              <Plus size={14} aria-hidden /> <span>{copy.addAttendee}</span>
            </button>
          </div>
        )}
        {unitPrice && copy.total && <p className="text-[15px]">{fill(copy.total, { price: unitPrice, n: rows.length })}</p>}
      </fieldset>

      {copy.terms && (
        <div className="grid gap-2">
          <label className="check-row text-[15px] leading-snug">
            <input type="checkbox" name="terms" className="check" required aria-invalid={err('terms') ? true : undefined} aria-describedby={err('terms') ? `${formErrorId}-terms` : undefined} />
            <span>
              {termsBefore}
              {termsAfter !== undefined && copy.termsLabel ? (
                <>
                  <Link href={termsHref} className="prose-link" target="_blank">
                    {copy.termsLabel}
                  </Link>
                  {termsAfter}
                </>
              ) : null}
            </span>
          </label>
          {err('terms') && (
            <span id={`${formErrorId}-terms`} className="field-error pl-[30px]">
              <AlertCircle aria-hidden /> {err('terms')}
            </span>
          )}
        </div>
      )}

      <div className="hp" aria-hidden>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input ref={startedRef} type="hidden" name="startedAt" />

      {formError && (
        <p id={formErrorId} role="alert" className="enquiry-alert">
          <AlertCircle aria-hidden /> {formError}
        </p>
      )}
      {copy.button && (
        <div className="grid gap-3">
          <div>
            <button type="submit" className={`btn btn--primary btn--lg ${pending ? 'is-loading' : ''}`} disabled={!ready} aria-busy={pending || undefined} aria-describedby={formError ? formErrorId : undefined}>
              <span>{pending && copy.sending ? copy.sending : copy.button}</span>
              <Prompt />
            </button>
          </div>
          {copy.buttonNote && <p className="text-[14px] muted max-w-[60ch]">{copy.buttonNote}</p>}
        </div>
      )}
    </form>
  )
}
