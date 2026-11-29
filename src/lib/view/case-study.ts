import 'server-only'

import type { CaseCardData } from '@/components/patterns/Cards'
import type { CaseStudy, SiteCopy } from '@/payload-types'

import { isStaging } from '../site-mode'
import { label } from './copy'
import { toImage } from './image'

/** Results are shown on the live site only once the client has confirmed them; staging shows every one. */
export function caseResult(study: CaseStudy): CaseCardData['result'] {
  const results = (study.results ?? []).filter((r) => r.figure && r.label)
  const usable = isStaging() ? results : results.filter((r) => r.clientConfirmed)
  return usable[0] ? { figure: usable[0].figure, label: usable[0].label } : undefined
}

/**
 * A case study as the ink proof card (Home proof band, service pages): tags (Site copy's case-study label, then the
 * sector), the first usable result, the title and the "read" link. Null without the link's words.
 */
export function caseCard(study: CaseStudy, copy: SiteCopy): CaseCardData | null {
  const readLabel = label(copy.labels?.readCaseStudy)
  if (!readLabel) return null
  const tagLabel = label(copy.labels?.caseStudy)
  const sector = typeof study.sector === 'object' && study.sector ? study.sector.title : null
  return {
    title: study.title,
    href: `/case-studies/${study.slug}`,
    image: toImage(study.image, 'card'),
    tags: [...(tagLabel ? [{ label: tagLabel, tone: 'accent' as const }] : []), ...(sector ? [{ label: sector }] : [])],
    result: caseResult(study),
    actionLabel: readLabel,
  }
}
