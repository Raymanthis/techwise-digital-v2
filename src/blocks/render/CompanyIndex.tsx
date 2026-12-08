import type { ReactNode } from 'react'

import { CaseStudyCard } from '@/components/patterns/Cards'
import { IndexRow } from '@/components/patterns/IndexRow'
import { caseCard } from '@/lib/view/case-study'
import { siteCaseStudies, siteRoles } from '@/lib/view/company'
import { siteCopy } from '@/lib/view/site'
import type { CollectionIndexBlock as Data } from '@/payload-types'

/**
 * The body of a `collectionIndex` block for the company collections, for CollectionIndex to draw under its heading
 * (wire-up: `else if (block.collection === 'case-studies' || block.collection === 'roles') body = await companyIndexBody(block)`).
 * - case-studies: the ink case-study cards two across (an odd count runs the last one full width). On the live site
 *   samples are left out, and with fewer than two real studies there is no section (PRD 6.10).
 * - roles: open roles as ruled index rows (title, location), each linking to its page. Zero roles → no section; the
 *   Careers page's closing band still offers "register your interest".
 */
export async function companyIndexBody(block: Data): Promise<ReactNode> {
  if (block.collection === 'case-studies') {
    const [studies, copy] = await Promise.all([siteCaseStudies(), siteCopy()])
    const cards = studies.flatMap((s) => {
      const c = caseCard(s, copy)
      return c ? [c] : []
    })
    if (cards.length < 2) return null
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        {cards.map((c, i) => (
          <CaseStudyCard key={c.href} data={c} className={cards.length % 2 === 1 && i === cards.length - 1 ? 'lg:col-span-2' : ''} />
        ))}
      </div>
    )
  }
  if (block.collection === 'roles') {
    const roles = await siteRoles()
    if (!roles.length) return null
    return (
      <ul className="border-t hairline">
        {roles.map((r) => (
          <li key={r.id}>
            <IndexRow href={`/careers/${r.slug}`} icon="briefcase" title={r.title} line={r.location} />
          </li>
        ))}
      </ul>
    )
  }
  return null
}
