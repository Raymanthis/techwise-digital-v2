import 'server-only'

import type { EnquiryCopy } from '@/components/forms/EnquiryForm'
import type { SelectOption } from '@/components/ui/Select'
import type { Platform, Service, SiteCopy } from '@/payload-types'

import { label } from './copy'

/** The enquiry form's choices: services and platforms in groups, then training and "something else". */
export function interestOptions(services: Service[], platforms: Platform[], ef: NonNullable<SiteCopy['enquiryForm']>): SelectOption[] {
  return [
    ...(label(ef.interestServices) ? services.map((s) => ({ value: `service:${s.slug}`, label: s.title, group: ef.interestServices! })) : []),
    ...(label(ef.interestPlatforms) ? platforms.map((p) => ({ value: `platform:${p.slug}`, label: p.title, group: ef.interestPlatforms! })) : []),
    ...(label(ef.interestTraining) ? [{ value: 'training', label: ef.interestTraining! }] : []),
    ...(label(ef.interestOther) ? [{ value: 'other', label: ef.interestOther! }] : []),
  ]
}

/** Site copy's enquiry form group as the form's labels; empty labels are left out, error codes map to messages. */
export function enquiryCopy(ef: NonNullable<SiteCopy['enquiryForm']>): EnquiryCopy {
  const pick = <K extends keyof typeof ef>(k: K) => (typeof ef[k] === 'string' ? label(ef[k] as string) : undefined)
  const e = ef.errors ?? {}
  return {
    nameLabel: pick('nameLabel'),
    companyLabel: pick('companyLabel'),
    emailLabel: pick('emailLabel'),
    phoneLabel: pick('phoneLabel'),
    interestLabel: pick('interestLabel'),
    interestPlaceholder: pick('interestPlaceholder'),
    messageLabel: pick('messageLabel'),
    messagePlaceholder: pick('messagePlaceholder'),
    optional: pick('optional'),
    consent: pick('consent'),
    privacyLabel: pick('privacyLabel'),
    privacyHref: pick('privacyHref'),
    button: pick('button'),
    sending: pick('sending'),
    successHeading: pick('successHeading'),
    successBody: pick('successBody'),
    errors: Object.fromEntries(Object.entries(e).filter(([k, v]) => k !== 'id' && typeof v === 'string' && v.trim())),
  }
}
