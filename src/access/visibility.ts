import type { Access, Where } from 'payload'

import { isStaging } from '../lib/site-mode'
import { isStaff } from './roles'

/** Collections whose sample records must never be public in live mode (PRD §9). */
export const HIDDEN_UNTIL_REAL = [
  'team-members',
  'case-studies',
  'testimonials',
  'certifications',
  'roles',
] as const

/**
 * Read access for public content.
 * - Signed-in staff: everything.
 * - Anonymous in staging: everything (staging shows drafts and samples by owner decision).
 * - Anonymous in live: only published records when `opts.drafts` is set, and only real records
 *   (`isSample` false) for 'hiddenUntilReal'. With neither constraint, everything.
 */
export function publicRead(collection: 'default' | 'hiddenUntilReal', opts: { drafts?: boolean } = {}): Access {
  return ({ req: { user } }) => {
    if (isStaff(user)) return true
    if (isStaging()) return true
    const constraints: Where[] = []
    if (opts.drafts) constraints.push({ _status: { equals: 'published' } })
    if (collection === 'hiddenUntilReal') constraints.push({ isSample: { equals: false } })
    if (constraints.length === 0) return true
    if (constraints.length === 1) return constraints[0]
    return { and: constraints }
  }
}

export type VisibilityKind = 'hiddenUntilReal' | 'figuresHidden' | 'notBookable' | 'default'

/** Pure helper for the front end. `figuresHidden` and `notBookable` hide only parts of a record, not the record. */
export function isVisibleSample(doc: { isSample?: boolean | null }, kind: VisibilityKind): boolean {
  if (kind === 'hiddenUntilReal') return isStaging() || !doc.isSample
  return true
}

export type FactRule = 'mustBeReal' | 'hiddenUntilReal' | 'default'

export const FACT_RULES: Record<string, FactRule> = {
  // Must be real before launch
  registeredName: 'mustBeReal',
  companyNumber: 'mustBeReal',
  registeredOffice: 'mustBeReal',
  phoneMain: 'mustBeReal',
  phoneTraining: 'mustBeReal',
  emailEnquiries: 'mustBeReal',
  emailTraining: 'mustBeReal',
  emailCareers: 'mustBeReal',
  emailPrivacy: 'mustBeReal',
  legalLine: 'mustBeReal',
  // Omitted from the live site while sample
  partnerStatus: 'hiddenUntilReal',
  partnerDesignations: 'hiddenUntilReal',
  reviews: 'hiddenUntilReal',
  socials: 'hiddenUntilReal',
  teamSizeRange: 'hiddenUntilReal',
  officeHours: 'hiddenUntilReal',
  milestones: 'hiddenUntilReal',
  // Everything else
  tradingAddress: 'default',
  geo: 'default',
  foundedYear: 'default',
  tagline: 'default',
  workingLine: 'default',
}
