import 'server-only'

import { FACT_RULES } from '../../access/visibility'
import type { FactSheet } from '../../payload-types'
import { siteMode, type SiteMode } from '../site-mode'

export type PublicFacts = {
  registeredName?: string
  companyNumber?: string
  registeredOffice?: string[]
  phoneMain?: string
  phoneTraining?: string
  emailEnquiries?: string
  emailTraining?: string
  emailCareers?: string
  emailPrivacy?: string
  /** The legal line with its tokens filled in. Undefined while the facts behind it are still sample on the live site. */
  legalLine?: string
  partnerStatus?: string
  partnerDesignations?: { title: string; issuer?: string }[]
  reviews?: { source: string; rating: number; count: number; asOf: string }
  socials?: { network: string; handle?: string; href: string }[]
  teamSizeRange?: string
  officeHours?: string
  milestones?: { year: number; title: string; body?: string }[]
  geo?: { lat: number; lng: number }
  tradingAddress?: string[]
  foundedYear?: number
  tagline?: string
  workingLine?: string
}

type Group = { value?: unknown; isSample?: boolean | null } | undefined

const nonEmpty = (value: string | null | undefined): string | undefined => (value && value.trim() ? value : undefined)
const lines = (rows: { line: string }[] | null | undefined): string[] | undefined => {
  const out = (rows ?? []).map((r) => r.line).filter((l) => l && l.trim())
  return out.length ? out : undefined
}

/**
 * In live mode a "hidden until real" fact that is still sample is dropped, and so is a missing flag
 * (a missing flag counts as sample). The Payload field access does the same; this is the second guard.
 */
function visible(key: string, group: Group, mode: SiteMode): boolean {
  if (mode === 'staging') return true
  if (FACT_RULES[key] !== 'hiddenUntilReal') return true
  return group?.isSample === false
}

/** Fills `{{registeredName}}`, `{{companyNumber}}`, `{{registeredOffice}}`, `{{tradingName}}` and `{{year}}` in a legal line template. */
export function legalLine(template: string | null | undefined, facts: Pick<PublicFacts, 'registeredName' | 'companyNumber' | 'registeredOffice'>, now: Date = new Date()): string | undefined {
  const text = nonEmpty(template)
  if (!text) return undefined
  const tokens: Record<string, string> = {
    registeredName: facts.registeredName ?? '',
    tradingName: 'TechWise Digital',
    companyNumber: facts.companyNumber ?? '',
    registeredOffice: (facts.registeredOffice ?? []).join(', '),
    year: String(now.getFullYear()),
  }
  const filled = text.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, name: string) => tokens[name] ?? match)
  return /\{\{\s*\w+\s*\}\}/.test(filled) ? undefined : filled
}

/**
 * The fact sheet flattened to plain values, with the live-mode rules applied in code as well as in
 * Payload's field access. Facts that are "hidden until real" disappear while sample; the legal line is held
 * back until the registered name, company number and registered office are all real.
 */
export function publicFacts(sheet: FactSheet, mode: SiteMode = siteMode(), now: Date = new Date()): PublicFacts {
  const f = sheet
  const out: PublicFacts = {}

  out.registeredName = nonEmpty(f.registeredName?.value)
  out.companyNumber = nonEmpty(f.companyNumber?.value)
  out.registeredOffice = lines(f.registeredOffice?.value)
  out.phoneMain = nonEmpty(f.phoneMain?.value)
  out.phoneTraining = nonEmpty(f.phoneTraining?.value)
  out.emailEnquiries = nonEmpty(f.emailEnquiries?.value)
  out.emailTraining = nonEmpty(f.emailTraining?.value)
  out.emailCareers = nonEmpty(f.emailCareers?.value)
  out.emailPrivacy = nonEmpty(f.emailPrivacy?.value)

  const identityReal = [f.registeredName, f.companyNumber, f.registeredOffice, f.legalLine].every((g) => g?.isSample === false)
  if (mode === 'staging' || identityReal) out.legalLine = legalLine(f.legalLine?.value, out, now)

  if (visible('partnerStatus', f.partnerStatus, mode)) out.partnerStatus = nonEmpty(f.partnerStatus?.value)
  if (visible('partnerDesignations', f.partnerDesignations, mode)) {
    const rows = (f.partnerDesignations?.value ?? []).filter((d) => d.title?.trim())
    if (rows.length) out.partnerDesignations = rows.map((d) => ({ title: d.title, ...(d.issuer ? { issuer: d.issuer } : {}) }))
  }
  if (visible('reviews', f.reviews, mode)) {
    const r = f.reviews?.value
    if (r && r.source && typeof r.rating === 'number' && typeof r.count === 'number' && r.asOf) {
      out.reviews = { source: r.source, rating: r.rating, count: r.count, asOf: r.asOf }
    }
  }
  if (visible('socials', f.socials, mode)) {
    const rows = (f.socials?.value ?? []).filter((s) => s.network && s.href)
    if (rows.length) out.socials = rows.map((s) => ({ network: s.network, href: s.href, ...(s.handle ? { handle: s.handle } : {}) }))
  }
  if (visible('teamSizeRange', f.teamSizeRange, mode)) out.teamSizeRange = nonEmpty(f.teamSizeRange?.value)
  if (visible('officeHours', f.officeHours, mode)) out.officeHours = nonEmpty(f.officeHours?.value)
  if (visible('milestones', f.milestones, mode)) {
    const rows = (f.milestones?.value ?? []).filter((m) => typeof m.year === 'number' && m.title)
    if (rows.length) out.milestones = rows.map((m) => ({ year: m.year, title: m.title, ...(m.body ? { body: m.body } : {}) }))
  }

  const geo = f.geo?.value
  if (geo && typeof geo.lat === 'number' && typeof geo.lng === 'number') out.geo = { lat: geo.lat, lng: geo.lng }
  out.tradingAddress = lines(f.tradingAddress?.value)
  if (typeof f.foundedYear === 'number') out.foundedYear = f.foundedYear
  out.tagline = nonEmpty(f.tagline)
  out.workingLine = nonEmpty(f.workingLine)

  // Leave out keys with no value, so callers can test `facts.reviews === undefined`.
  for (const key of Object.keys(out) as (keyof PublicFacts)[]) if (out[key] === undefined) delete out[key]
  return out
}
