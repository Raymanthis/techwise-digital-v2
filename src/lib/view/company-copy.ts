import 'server-only'

import type { SiteCopy } from '@/payload-types'

import { label } from './copy'

/**
 * Site copy for the case-study and role templates. These groups are not in the SiteCopy global yet (a schema change
 * owned by the orchestrator); until they are, every label here is undefined and its element is left out.
 */
type CaseStudyPageCopy = {
  challengeHeading?: string | null
  approachHeading?: string | null
  outcomeHeading?: string | null
  resultsHeading?: string | null
  relatedHeading?: string | null
  ctaHeading?: string | null
  ctaBody?: string | null
}
type RolePageCopy = {
  summaryHeading?: string | null
  responsibilitiesHeading?: string | null
  requirementsHeading?: string | null
  locationLabel?: string | null
  salaryLabel?: string | null
  closingLabel?: string | null
  applyHeading?: string | null
  applyBody?: string | null
  applyCta?: string | null
}

type Labels<T> = { [K in keyof T]?: string }
const clean = <T extends Record<string, string | null | undefined>>(o: T | undefined): Labels<T> =>
  Object.fromEntries(Object.entries(o ?? {}).flatMap(([k, v]) => (label(v) ? [[k, v]] : []))) as Labels<T>

export const caseStudyPageCopy = (copy: SiteCopy) => clean((copy as SiteCopy & { caseStudyPage?: CaseStudyPageCopy }).caseStudyPage)
export const rolePageCopy = (copy: SiteCopy) => clean((copy as SiteCopy & { rolePage?: RolePageCopy }).rolePage)
