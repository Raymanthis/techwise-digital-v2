import 'server-only'

import type { TierRow } from '@/components/patterns/TiersTable'
import type { SiteCopy, SupportTier } from '@/payload-types'

import { label } from './copy'

/** Support plans: the Site copy row names, the tiers' values; rows whose figures are all hidden are left out. */
export function tierRows(tiers: SupportTier[], names: NonNullable<NonNullable<SiteCopy['servicePage']>['tierRows']>): { rows: TierRow[]; figuresHidden: boolean } {
  const rows: TierRow[] = []
  let figuresHidden = false
  const text = (name: string | null | undefined, values: (string | null | undefined)[], sub = false) => {
    if (!label(name)) return
    if (values.every((v) => !v)) return void (figuresHidden = true)
    rows.push({ kind: 'text', label: name!, values: values.map((v) => v ?? null), sub })
  }
  const check = (name: string | null | undefined, values: (boolean | null | undefined)[]) => {
    if (label(name)) rows.push({ kind: 'check', label: name!, values: values.map(Boolean) })
  }
  text(names.hoursOfCover, tiers.map((t) => t.hoursOfCover))
  const targets = (['p1', 'p2', 'p3'] as const).map((p) => ({ name: names[p], values: tiers.map((t) => t.responseTargets?.[p]) }))
  const shown = targets.filter((t) => label(t.name) && t.values.some(Boolean))
  if (targets.some((t) => t.values.every((v) => !v))) figuresHidden = true
  if (shown.length && label(names.responseTargets)) {
    rows.push({ kind: 'group', label: names.responseTargets! })
    shown.forEach((t) => text(t.name, t.values, true))
  }
  check(names.accountManagement, tiers.map((t) => t.accountManagement))
  check(names.quarterlyReview, tiers.map((t) => t.quarterlyReview))
  check(names.proactiveMonitoring, tiers.map((t) => t.proactiveMonitoring))
  check(names.securityAudit, tiers.map((t) => t.securityAudit))
  text(names.priceFrom, tiers.map((t) => t.priceFrom))
  return { rows, figuresHidden }
}
