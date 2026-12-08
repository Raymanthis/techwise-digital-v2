import type { FormEmbedBlock as Data } from '@/payload-types'

/** Placeholder: a lane replaces this with the real band. Draws nothing until then. */
export function FormEmbedBlock({ block }: { block: Data }) {
  void block
  return null
}
