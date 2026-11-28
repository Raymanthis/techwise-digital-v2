import { Award, Clock, Star, type LucideIcon } from 'lucide-react'

import { StatementBand } from '@/components/patterns/StatementBand'
import { siteFacts } from '@/lib/view/site'
import type { ProofStripBlock as ProofStripData } from '@/payload-types'

/** "Google reviews" already says "reviews"; any other source gets the word added. */
const reviewLine = (r: { rating: number; count: number; source: string }) => {
  const source = r.source.replace(/\s+reviews?$/i, '').trim()
  return `${r.rating} from ${r.count} ${source} reviews`
}

/**
 * Proof strip (paper): the statement band with up to three proof items from the fact sheet — founded, partner
 * status, reviews. A fact still sample on the live site is absent, so its item goes; with fewer than two items the
 * band hides rather than stand on one.
 */
export async function ProofStripBlock({ block }: { block: ProofStripData }) {
  const facts = await siteFacts()
  const items: { icon: LucideIcon; text: string }[] = []
  if (facts.foundedYear) items.push({ icon: Clock, text: `Since ${facts.foundedYear}` })
  if (facts.partnerStatus) items.push({ icon: Award, text: facts.partnerStatus })
  if (facts.reviews) items.push({ icon: Star, text: reviewLine(facts.reviews) })
  if (items.length < 2) return null
  return <StatementBand heading={block.heading} statement={block.statement} items={items} id={block.id ? `proof-${block.id}` : undefined} />
}
