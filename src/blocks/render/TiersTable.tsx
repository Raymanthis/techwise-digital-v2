import type { TiersTableBlock as Data } from '@/payload-types'

/** Placeholder: a lane replaces this with the real band. Draws nothing until then. */
export function TiersTableBlock({ block }: { block: Data }) {
  void block
  return null
}
