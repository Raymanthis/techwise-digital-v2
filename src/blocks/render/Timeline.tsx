import type { TimelineBlock as Data } from '@/payload-types'

/** Placeholder: a lane replaces this with the real band. Draws nothing until then. */
export function TimelineBlock({ block }: { block: Data }) {
  void block
  return null
}
