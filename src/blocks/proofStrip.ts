import type { Block } from 'payload'

export const proofStripBlock: Block = {
  slug: 'proofStrip',
  interfaceName: 'ProofStripBlock',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
    {
      name: 'statement',
      type: 'textarea',
      admin: { description: 'One or two sentences on who you help and how. Shown beside the proof figures.' },
    },
  ],
}
