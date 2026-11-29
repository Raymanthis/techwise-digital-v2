import { z } from 'zod'

export type EnquiryField = 'name' | 'company' | 'email' | 'phone' | 'interest' | 'message' | 'consent'
export type EnquiryErrorCode = 'required' | 'email' | 'tooLong' | 'tooShort' | 'consent' | 'invalid'

const INTEREST = /^(service|platform):[a-z0-9-]+$|^(training|other)$/
const PHONE = /^[0-9\s+()-]*$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** The message carried by every issue is the error code itself, so the form can pick the words from Site copy. */
const text = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { error: 'tooLong' })

export const enquirySchema = z.object({
  name: text(120).min(1, { error: 'required' }),
  company: text(120).optional().default(''),
  email: text(200)
    .min(1, { error: 'required' })
    .refine((v) => v === '' || EMAIL.test(v), { error: 'email' }),
  phone: text(40)
    .optional()
    .default('')
    .refine((v) => PHONE.test(v), { error: 'invalid' }),
  interest: z
    .string()
    .trim()
    .optional()
    .default('')
    .refine((v) => v === '' || INTEREST.test(v), { error: 'invalid' }),
  message: z
    .string()
    .trim()
    .min(1, { error: 'required' })
    .min(10, { error: 'tooShort' })
    .max(4000, { error: 'tooLong' }),
  consent: z.string().refine((v) => v === 'on', { error: 'consent' }),
})

export type EnquiryInput = z.infer<typeof enquirySchema>

const FIELDS: readonly EnquiryField[] = ['name', 'company', 'email', 'phone', 'interest', 'message', 'consent']
const CODES: readonly string[] = ['required', 'email', 'tooLong', 'tooShort', 'consent', 'invalid']

const read = (form: FormData, key: string): string => {
  const value = form.get(key)
  return typeof value === 'string' ? value : ''
}

/** Reads the posted fields and checks them. One code per field: the first problem found. */
export function parseEnquiry(
  form: FormData,
): { ok: true; data: EnquiryInput } | { ok: false; errors: Partial<Record<EnquiryField, EnquiryErrorCode>> } {
  const raw = Object.fromEntries(FIELDS.map((f) => [f, read(form, f)]))
  const result = enquirySchema.safeParse(raw)
  if (result.success) return { ok: true, data: result.data }
  const errors: Partial<Record<EnquiryField, EnquiryErrorCode>> = {}
  for (const issue of result.error.issues) {
    const field = issue.path[0] as EnquiryField | undefined
    if (!field || errors[field]) continue
    errors[field] = (CODES.includes(issue.message) ? issue.message : 'invalid') as EnquiryErrorCode
  }
  return { ok: false, errors }
}
