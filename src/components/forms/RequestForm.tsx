'use client'

import { AlertCircle, Check } from 'lucide-react'
import Link from 'next/link'
import { startTransition, useActionState, useEffect, useId, useRef, useSyncExternalStore, type FormEvent } from 'react'

import { Prompt } from '@/components/ui/Button'
import { TextArea, TextField } from '@/components/ui/Field'
import { Select, type SelectOption } from '@/components/ui/Select'
import type { EnquiryState } from '@/lib/forms/core'
import { submitCallback, submitRegisterInterest, submitTeamTraining } from '@/lib/forms/requests'
import type { RequestKind } from '@/lib/forms/requests-schema'
import type { EnquiryField } from '@/lib/forms/schema'

import type { EnquiryCopy } from './EnquiryForm'

const INITIAL: EnquiryState = { status: 'idle' }
const noop = () => () => {}

const ACTIONS = { callback: submitCallback, 'team-training': submitTeamTraining, 'register-interest': submitRegisterInterest } as const

/** Which fields each form asks for, and which of them must be filled in. Labels come from Site copy → Enquiry form. */
const FIELDS: Record<RequestKind, { required: EnquiryField[]; optional: EnquiryField[] }> = {
  callback: { required: ['name', 'phone'], optional: ['email', 'company', 'message'] },
  'team-training': { required: ['name', 'company', 'email', 'message'], optional: ['phone'] },
  'register-interest': { required: ['name', 'email'], optional: ['interest', 'message'] },
}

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
 * The short request forms on the enquiry form's core: a call back (Contact's "Book a call"), team training and
 * register interest in a course. Same guards (honeypot, `startedAt` once hydrated), same error handling and focus
 * moves, same success panel; each posts to its own server action and is stored with its own submission type.
 * `options` fills the register-interest course list.
 */
export function RequestForm({ kind, copy, button, options = [], defaultInterest }: { kind: RequestKind; copy: EnquiryCopy; button?: string; options?: SelectOption[]; defaultInterest?: string }) {
  const [state, formAction, pending] = useActionState(ACTIONS[kind], INITIAL)
  const ready = useSyncExternalStore(noop, () => true, () => false)
  const formRef = useRef<HTMLFormElement>(null)
  const startedRef = useRef<HTMLInputElement>(null)
  const pageRef = useRef<HTMLInputElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)
  const formErrorId = useId()

  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now())
    if (pageRef.current) pageRef.current.value = window.location.pathname
  }, [])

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

  const spec = FIELDS[kind]
  const shows = (f: EnquiryField) => spec.required.includes(f) || spec.optional.includes(f)
  const opt = (f: EnquiryField) => (spec.optional.includes(f) ? (copy.optional ?? false) : false)
  const err = (f: EnquiryField) => {
    const code = state.status === 'error' ? state.errors?.[f] : undefined
    return code ? (copy.errors[code] ?? copy.errors.invalid) : undefined
  }
  const formError = state.status === 'error' && state.formError ? copy.errors[state.formError] : undefined
  const label = button ?? copy.button

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!ready || pending) return
    const data = new FormData(e.currentTarget)
    startTransition(() => formAction(data))
  }

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        {copy.nameLabel && <TextField label={copy.nameLabel} name="name" autoComplete="name" required maxLength={120} error={err('name')} />}
        {shows('company') && copy.companyLabel && (
          <TextField label={copy.companyLabel} name="company" autoComplete="organization" required={spec.required.includes('company')} maxLength={120} optional={opt('company')} error={err('company')} />
        )}
        {shows('phone') && copy.phoneLabel && (
          <TextField label={copy.phoneLabel} name="phone" type="tel" autoComplete="tel" required={spec.required.includes('phone')} maxLength={40} optional={opt('phone')} error={err('phone')} />
        )}
        {shows('email') && copy.emailLabel && (
          <TextField label={copy.emailLabel} name="email" type="email" autoComplete="email" required={spec.required.includes('email')} maxLength={200} optional={opt('email')} error={err('email')} />
        )}
      </div>
      {shows('interest') && copy.interestLabel && options.length > 0 && (
        <Select label={copy.interestLabel} name="interest" options={options} defaultValue={defaultInterest} placeholder={copy.interestPlaceholder} optionalLabel={opt('interest')} error={err('interest')} />
      )}
      {shows('message') && copy.messageLabel && (
        <TextArea
          label={copy.messageLabel}
          name="message"
          placeholder={copy.messagePlaceholder}
          required={spec.required.includes('message')}
          optional={opt('message')}
          rows={kind === 'team-training' ? 5 : 3}
          maxLength={4000}
          error={err('message')}
        />
      )}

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

      <div className="hp" aria-hidden>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input ref={startedRef} type="hidden" name="startedAt" />
      <input ref={pageRef} type="hidden" name="pageUrl" />

      {formError && (
        <p id={formErrorId} role="alert" className="enquiry-alert">
          <AlertCircle aria-hidden /> {formError}
        </p>
      )}
      {label && (
        <div>
          <button
            type="submit"
            className={`btn btn--primary btn--lg ${pending ? 'is-loading' : ''}`}
            disabled={!ready}
            aria-busy={pending || undefined}
            aria-describedby={formError ? formErrorId : undefined}
          >
            <span>{pending && copy.sending ? copy.sending : label}</span>
            <Prompt />
          </button>
        </div>
      )}
    </form>
  )
}

/** Contact's "Book a call": a call-back request until a scheduling tool is chosen. */
export const CallbackForm = (props: { copy: EnquiryCopy; button?: string }) => <RequestForm kind="callback" {...props} />
/** A team training enquiry, stored for the training team. */
export const TeamTrainingForm = (props: { copy: EnquiryCopy; button?: string }) => <RequestForm kind="team-training" {...props} />
/** Register interest in a course that has no dates yet (or in training generally). */
export const RegisterInterestForm = (props: { copy: EnquiryCopy; button?: string; options: SelectOption[]; defaultInterest?: string }) => (
  <RequestForm kind="register-interest" {...props} />
)
