import { z } from 'zod'

export type BookingErrorCode = 'required' | 'email' | 'tooLong' | 'invalid' | 'terms'
export type BookingField = 'name' | 'email' | 'phone' | 'company' | 'vatNumber' | 'terms' | `attendee.${number}.name` | `attendee.${number}.email`

export const MAX_ATTENDEES = 10

const PHONE = /^[0-9\s+()-]*$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const text = (max: number) => z.string().trim().max(max, { error: 'tooLong' })
const email = text(200)
  .min(1, { error: 'required' })
  .refine((v) => v === '' || EMAIL.test(v), { error: 'email' })

export const bookingSchema = z.object({
  session: z.coerce.number().int().positive(),
  name: text(120).min(1, { error: 'required' }),
  email,
  phone: text(40)
    .min(1, { error: 'required' })
    .refine((v) => PHONE.test(v), { error: 'invalid' }),
  company: text(120).optional().default(''),
  vatNumber: text(40).optional().default(''),
  invoice: z.boolean(),
  attendees: z.array(z.object({ name: text(120).min(1, { error: 'required' }), email })).min(1).max(MAX_ATTENDEES),
  terms: z.string().refine((v) => v === 'on', { error: 'terms' }),
})

export type BookingInput = z.infer<typeof bookingSchema>

const CODES: readonly string[] = ['required', 'email', 'tooLong', 'invalid', 'terms']

const read = (form: FormData, key: string): string => {
  const value = form.get(key)
  return typeof value === 'string' ? value : ''
}

/** Reads the booking form (attendees posted as attendee.<n>.name / attendee.<n>.email) and checks it. */
export function parseBooking(form: FormData): { ok: true; data: BookingInput } | { ok: false; errors: Partial<Record<string, BookingErrorCode>> } {
  const indexes = new Set<number>()
  for (const key of form.keys()) {
    const m = /^attendee\.(\d+)\.(name|email)$/.exec(key)
    if (m) indexes.add(Number(m[1]))
  }
  const order = [...indexes].sort((a, b) => a - b).slice(0, MAX_ATTENDEES + 1)
  const raw = {
    session: read(form, 'session'),
    name: read(form, 'name'),
    email: read(form, 'email'),
    phone: read(form, 'phone'),
    company: read(form, 'company'),
    vatNumber: read(form, 'vatNumber'),
    invoice: read(form, 'invoice') === 'on',
    attendees: order.map((i) => ({ name: read(form, `attendee.${i}.name`), email: read(form, `attendee.${i}.email`) })),
    terms: read(form, 'terms'),
  }
  const result = bookingSchema.safeParse(raw)
  if (result.success) return { ok: true, data: result.data }
  const errors: Partial<Record<string, BookingErrorCode>> = {}
  for (const issue of result.error.issues) {
    const [head, index, leaf] = issue.path
    const key = head === 'attendees' && typeof index === 'number' && typeof leaf === 'string' ? `attendee.${order[index]}.${leaf}` : String(head)
    if (errors[key]) continue
    errors[key] = (CODES.includes(issue.message) ? issue.message : 'invalid') as BookingErrorCode
  }
  return { ok: false, errors }
}
