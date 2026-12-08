import type { TeamGridBlock as Data } from '@/payload-types'

/** Placeholder: a lane replaces this with the real band. Draws nothing until then. */
export function TeamGridBlock({ block }: { block: Data }) {
  void block
  return null
}
