'use server'

import { headers } from 'next/headers'

import { getCms } from '../cms/client'
import { handleEnquiry, type EnquiryState } from './core'

/** The enquiry form's server action: works out the sender's address and hands everything to `handleEnquiry`. */
export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip')?.trim() || null
  return handleEnquiry(form, {
    ip,
    now: new Date(),
    payload: await getCms(),
    secret: process.env.PAYLOAD_SECRET ?? '',
    turnstileSecret: process.env.TURNSTILE_SECRET_KEY || undefined,
  })
}
