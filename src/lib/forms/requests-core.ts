import { createHash } from 'node:crypto'

import type { EnquiryContext, EnquiryState } from './core'
import { notifyEnquiry } from './notify'
import { parseRequest, type RequestKind } from './requests-schema'

const MIN_FILL_MS = 3000
const HOUR_MS = 60 * 60 * 1000
const MAX_PER_HOUR = 5

const field = (form: FormData, key: string): string => {
  const value = form.get(key)
  return typeof value === 'string' ? value : ''
}

function cleanPath(value: string): string | undefined {
  const trimmed = value.trim()
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) return undefined
  return trimmed.slice(0, 300)
}

async function turnstilePasses(token: string, secret: string, ip: string | null): Promise<boolean> {
  if (!token) return false
  const body = new URLSearchParams({ secret, response: token })
  if (ip) body.set('remoteip', ip)
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body, signal: AbortSignal.timeout(5000) })
  if (!res.ok) return false
  return ((await res.json()) as { success?: boolean }).success === true
}

/**
 * Checks, stores and announces a callback, team training or register-interest request, with the same guards as
 * the enquiry form (honeypot, fill time, Turnstile when configured, five an hour per sender). Bots are told it
 * worked and nothing is kept. Team training requests carry the interest "training" so they reach the training team.
 */
export async function handleRequest(kind: RequestKind, form: FormData, ctx: EnquiryContext): Promise<EnquiryState> {
  try {
    const startedAt = Number(field(form, 'startedAt'))
    const tooQuick = !Number.isFinite(startedAt) || startedAt <= 0 || ctx.now.getTime() - startedAt < MIN_FILL_MS
    if (field(form, 'website') !== '' || tooQuick) return { status: 'ok' }

    const parsed = parseRequest(kind, form)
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

    let interest = kind === 'team-training' ? 'training' : ''
    if (kind === 'register-interest' && data.interest) {
      const course = /^course:(.+)$/.exec(data.interest)
      if (course) {
        const found = await ctx.payload.count({ collection: 'courses', overrideAccess: true, where: { slug: { equals: course[1] } } })
        if (found.totalDocs === 0) return { status: 'error', errors: { interest: 'invalid' } }
      }
      interest = data.interest
    }

    const pageUrl = cleanPath(field(form, 'pageUrl'))
    const doc = await ctx.payload.create({
      collection: 'form-submissions',
      overrideAccess: true,
      data: {
        type: kind,
        status: 'new',
        name: data.name,
        ...(data.company ? { company: data.company } : {}),
        ...(data.email ? { email: data.email } : {}),
        ...(data.phone ? { phone: data.phone } : {}),
        ...(interest ? { interest } : {}),
        ...(data.message ? { message: data.message } : {}),
        ...(pageUrl ? { pageUrl } : {}),
        consent: { privacy: true },
        ipHash,
      },
    })
    await notifyEnquiry(doc)
    return { status: 'ok' }
  } catch (error) {
    console.error(`${kind} request could not be handled`, error)
    return { status: 'error', formError: 'server' }
  }
}
