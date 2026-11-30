import { RuledGrid } from './RuledGrid'

/**
 * What's included: the ruled grid's `index` variant — each deliverable as a ruled cell with a small index, the
 * title and one sentence; four across when the count fills rows of four (4, 7, 8), three otherwise.
 */
export function Deliverables({ items }: { items: { key: string; title: string; line?: string | null }[] }) {
  return <RuledGrid items={items} />
}
