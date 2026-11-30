import { Award, Clock, Star, type LucideIcon } from 'lucide-react'

import { StatementBand } from '@/components/patterns/StatementBand'
import { fill } from '@/lib/view/copy'
import { siteCopy, siteFacts } from '@/lib/view/site'
import type { ProofStripBlock as ProofStripData } from '@/payload-types'

/** The label ends "… reviews", so a source already called "Google reviews" is trimmed to "Google". */
const reviewSource = (source: string) => source.replace(/\s+reviews?$/i, '').trim()

/**
 * ST — proof strip / statement (paper): the statement band with up to three proof items from the fact sheet —
 * founded, partner status, reviews. A fact still sample on the live site is absent, so its item goes; with fewer
 * than two items the band hides rather than stand on one. `showProof` off: the statement alone (a hub's opening
 * statement). `layout`: centred (Home) or split.
 */
export async function ProofStripBlock({ block }: { block: ProofStripData }) {
  const [facts, copy] = await Promise.all([siteFacts(), siteCopy()])
  const l = copy.labels ?? {}
  const items: { icon: LucideIcon; text: string }[] = []
  const since = facts.foundedYear ? fill(l.since, { year: facts.foundedYear }) : undefined
  if (since) items.push({ icon: Clock, text: since })
  if (facts.partnerStatus) items.push({ icon: Award, text: facts.partnerStatus })
  const reviews = facts.reviews ? fill(l.reviews, { rating: facts.reviews.rating, count: facts.reviews.count, source: reviewSource(facts.reviews.source) }) : undefined
  if (reviews) items.push({ icon: Star, text: reviews })
  const id = block.id ? `proof-${block.id}` : undefined
  // The band's eyebrow is its only heading: the eyebrow field, or the heading for blocks saved before it existed.
  const heading = block.eyebrow || block.heading
  if (block.showProof === false) return block.statement ? <StatementBand heading={heading} statement={block.statement} items={[]} id={id} layout={block.layout ?? 'centred'} /> : null
  if (items.length < 2) return null
  return <StatementBand heading={heading} statement={block.statement} items={items} id={id} layout={block.layout ?? 'centred'} />
}
