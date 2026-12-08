'use server'

import { headers } from 'next/headers'

import { getCms } from '../cms/client'
import type { EnquiryState } from './core'
import { handleRequest } from './requests-core'
import type { RequestKind } from './requests-schema'

async function submit(kind: RequestKind, form: FormData): Promise<EnquiryState> {
  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip')?.trim() || null
  return handleRequest(kind, form, {
    ip,
    now: new Date(),
    payload: await getCms(),
    secret: process.env.PAYLOAD_SECRET ?? '',
    turnstileSecret: process.env.TURNSTILE_SECRET_KEY || undefined,
  })
}

/** Server actions for the three request forms. */
export async function submitCallback(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  return submit('callback', form)
}

export async function submitTeamTraining(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  return submit('team-training', form)
}

export async function submitRegisterInterest(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  return submit('register-interest', form)
}
