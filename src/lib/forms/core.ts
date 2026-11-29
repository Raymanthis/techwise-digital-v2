import { createHash } from 'node:crypto'

import type { Payload } from 'payload'

import { notifyEnquiry } from './notify'
import type { EnquiryErrorCode, EnquiryField } from './schema'
import { parseEnquiry } from './schema'

export type EnquiryState = {
  status: 'idle' | 'ok' | 'error'
  errors?: Partial<Record<EnquiryField, EnquiryErrorCode>>
  formError?: 'rate' | 'server'
}

export type EnquiryContext = {
  ip: string | null
  now: Date
  payload: Payload
  secret: string
  turnstileSecret?: string
}

const MIN_FILL_MS = 3000
const HOUR_MS = 60 * 60 * 1000
const MAX_PER_HOUR = 5

const field = (form: FormData, key: string): string => {
  const value = form.get(key)
  return typeof value === 'string' ? value : ''
}

/** Accepts only a site path (starts with one slash, at most 300 characters); anything else is dropped. */
function cleanPath(value: string): string | undefined {
  const trimmed = value.trim()
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) return undefined
  return trimmed.slice(0, 300)
}

async function turnstilePasses(token: string, secret: string, ip: string | null): Promise<boolean> {
  if (!token) return false
  const body = new URLSearchParams({ secret, response: token })
  if (ip) body.set('remoteip', ip)
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body,
    signal: AbortSignal.timeout(5000),
  })
  if (!res.ok) return false
  const json = (await res.json()) as { success?: boolean }
  return json.success === true
}

/** Checks, stores and announces one enquiry. Bots are told it worked and nothing is kept. */
export async function handleEnquiry(form: FormData, ctx: EnquiryContext): Promise<EnquiryState> {
  try {
    // A missing, empty or zero start time means the form never ran in a browser: treat it as a bot.
    const startedAt = Number(field(form, 'startedAt'))
    const tooQuick = !Number.isFinite(startedAt) || startedAt <= 0 || ctx.now.getTime() - startedAt < MIN_FILL_MS
    if (field(form, 'website') !== '' || tooQuick) return { status: 'ok' }

    const parsed = parseEnquiry(form)
    if (!parsed.ok) return { status: 'error', errors: parsed.errors }
    const data = parsed.data

    if (ctx.turnstileSecret) {
      const passed = await turnstilePasses(field(form, 'cf-turnstile-response'), ctx.turnstileSecret, ctx.ip)
      if (!passed) return { status: 'error', formError: 'server' }
    }

    const ipHash = createHash('sha256').update(`${ctx.secret}:${ctx.ip ?? 'unknown'}`).digest('hex')
    const recent = await ctx.payload.count({
      collection: 'form-submissions',
      overrideAccess: true,
      where: { and: [{ ipHash: { equals: ipHash } }, { createdAt: { greater_than: new Date(ctx.now.getTime() - HOUR_MS).toISOString() } }] },
    })
    if (recent.totalDocs >= MAX_PER_HOUR) return { status: 'error', formError: 'rate' }

    const match = /^(service|platform):(.+)$/.exec(data.interest)
    if (match) {
      const found = await ctx.payload.count({
        collection: match[1] === 'service' ? 'services' : 'platforms',
        overrideAccess: true,
        where: { slug: { equals: match[2] } },
      })
      if (found.totalDocs === 0) return { status: 'error', errors: { interest: 'invalid' } }
    }

    const pageUrl = cleanPath(field(form, 'pageUrl'))
    const doc = await ctx.payload.create({
      collection: 'form-submissions',
      overrideAccess: true,
      data: {
        type: 'enquiry',
        status: 'new',
        name: data.name,
        ...(data.company ? { company: data.company } : {}),
        email: data.email,
        ...(data.phone ? { phone: data.phone } : {}),
        ...(data.interest ? { interest: data.interest } : {}),
        message: data.message,
        ...(pageUrl ? { pageUrl } : {}),
        consent: { privacy: true },
        ipHash,
      },
    })
    await notifyEnquiry(doc)
    return { status: 'ok' }
  } catch (error) {
    console.error('Enquiry could not be handled', error)
    return { status: 'error', formError: 'server' }
  }
}
