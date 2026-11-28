export type SiteMode = 'staging' | 'live'

/**
 * Reads SITE_MODE. Unset means `live` (fail closed: sample records stay hidden).
 * Any value other than staging/live throws, so a typo cannot silently expose staging content.
 */
export function siteMode(): SiteMode {
  const raw = process.env.SITE_MODE
  if (raw === undefined || raw.trim() === '') return 'live'
  const value = raw.trim().toLowerCase()
  if (value === 'staging' || value === 'live') return value
  throw new Error(`SITE_MODE must be "staging" or "live", got "${raw}"`)
}

export const isStaging = (): boolean => siteMode() === 'staging'
