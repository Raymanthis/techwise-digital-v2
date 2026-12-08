import { SectionHead } from '@/components/patterns/SectionHead'
import { TiersTable } from '@/components/patterns/TiersTable'
import { blockAnchor } from '@/lib/view/anchor'
import { label } from '@/lib/view/copy'
import { siteCopy } from '@/lib/view/site'
import { tierRows } from '@/lib/view/tiers'
import { isStaging } from '@/lib/site-mode'
import type { SupportTier, TiersTableBlock as Data } from '@/payload-types'

/**
 * TT — support plans on a Pages doc: the chosen tiers as columns, the row names from Site copy (the service page's
 * tier rows), the recommended tier marked. Drafts and samples are left out on live; none left → no band.
 */
export async function TiersTableBlock({ block }: { block: Data }) {
  const copy = await siteCopy()
  const sp = copy.servicePage ?? {}
  const tiers = (block.tiers ?? [])
    .filter((t): t is SupportTier => typeof t === 'object' && t !== null)
    .filter((t) => isStaging() || ((t._status ?? 'published') === 'published' && !t.isSample))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  if (!tiers.length || !sp.tierRows) return null
  const { rows } = tierRows(tiers, sp.tierRows)
  if (!rows.length) return null
  const heading = block.heading || label(sp.tiersHeading)
  const headingId = block.id ? `tiers-${block.id}` : undefined
  return (
    <section className="surface-paper" id={blockAnchor(block)} aria-labelledby={heading ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {heading && <SectionHead heading={heading} id={headingId} className="mb-12 lg:mb-16" />}
        <TiersTable
          caption={heading ?? ''}
          tiers={tiers.map((t) => ({ key: String(t.id), name: t.name, recommended: Boolean(t.recommended) }))}
          rows={rows}
          labels={{ included: label(sp.tierRows.included), notIncluded: label(sp.tierRows.notIncluded), recommended: label(sp.tiersRecommended) }}
        />
      </div>
    </section>
  )
}
