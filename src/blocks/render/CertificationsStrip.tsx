import type { CertificationsStripBlock as Data } from '@/payload-types'

/** Placeholder: a lane replaces this with the real band. Draws nothing until then. */
export function CertificationsStripBlock({ block }: { block: Data }) {
  void block
  return null
}
