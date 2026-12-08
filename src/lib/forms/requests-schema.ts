import { z } from 'zod'

import type { EnquiryErrorCode, EnquiryField } from './schema'

/** The three short request forms that sit beside the enquiry form. Each is stored as a Form submission of its own type. */
export type RequestKind = 'callback' | 'team-training' | 'register-interest'

const PHONE = /^[0-9\s+()-]*$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const COURSE = /^course:[a-z0-9-]+$|^other$/

const text = (max: number) => z.string().trim().max(max, { error: 'tooLong' })
const required = (max: number) => text(max).min(1, { error: 'required' })
const optional = (max: number) => text(max).optional().default('')
const email = (need: boolean) =>
  (need ? required(200) : optional(200)).refine((v) => v === '' || EMAIL.test(v), { error: 'email' })
const phone = (need: boolean) => (need ? required(40) : optional(40)).refine((v) => PHONE.test(v), { error: 'invalid' })
const consent = z.string().refine((v) => v === 'on', { error: 'consent' })

/**
 * - callback ("Book a call" until a scheduling tool is chosen): name and phone, an optional email, company and note.
 * - team-training: name, company, email and what the team needs; a phone number is optional.
 * - register-interest: name and email, the course (or "something else") and an optional note.
 */
export const REQUEST_SCHEMAS = {
  callback: z.object({
    name: required(120),
    company: optional(120),
    email: email(false),
    phone: phone(true),
    interest: z.string().optional().default(''),
    message: optional(4000),
    consent,
  }),
  'team-training': z.object({
    name: required(120),
    company: required(120),
    email: email(true),
    phone: phone(false),
    interest: z.string().optional().default(''),
    message: required(4000).min(10, { error: 'tooShort' }),
    consent,
  }),
  'register-interest': z.object({
    name: required(120),
    company: optional(120),
    email: email(true),
    phone: phone(false),
    interest: z
      .string()
      .trim()
      .optional()
      .default('')
      .refine((v) => v === '' || COURSE.test(v), { error: 'invalid' }),
    message: optional(4000),
    consent,
  }),
} as const

export type RequestInput = z.infer<(typeof REQUEST_SCHEMAS)['callback']>

const FIELDS: readonly EnquiryField[] = ['name', 'company', 'email', 'phone', 'interest', 'message', 'consent']
const CODES: readonly string[] = ['required', 'email', 'tooLong', 'tooShort', 'consent', 'invalid']

const read = (form: FormData, key: string): string => {
  const value = form.get(key)
  return typeof value === 'string' ? value : ''
}

/** Reads and checks one request form. One code per field, the first problem found, as the enquiry form does. */
export function parseRequest(
  kind: RequestKind,
  form: FormData,
): { ok: true; data: RequestInput } | { ok: false; errors: Partial<Record<EnquiryField, EnquiryErrorCode>> } {
  const raw = Object.fromEntries(FIELDS.map((f) => [f, read(form, f)]))
  const result = REQUEST_SCHEMAS[kind].safeParse(raw)
  if (result.success) return { ok: true, data: result.data }
  const errors: Partial<Record<EnquiryField, EnquiryErrorCode>> = {}
  for (const issue of result.error.issues) {
    const field = issue.path[0] as EnquiryField | undefined
    if (!field || errors[field]) continue
    errors[field] = (CODES.includes(issue.message) ? issue.message : 'invalid') as EnquiryErrorCode
  }
  return { ok: false, errors }
}
