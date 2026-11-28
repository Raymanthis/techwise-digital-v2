import type { Block } from 'payload'

export const proofStripBlock: Block = {
  slug: 'proofStrip',
  interfaceName: 'ProofStripBlock',
  fields: [
    { name: 'heading', type: 'text' },
  ],
}
