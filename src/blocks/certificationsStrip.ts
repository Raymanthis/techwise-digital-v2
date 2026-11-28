import type { Block } from 'payload'

export const certificationsStripBlock: Block = {
  slug: 'certificationsStrip',
  interfaceName: 'CertificationsStripBlock',
  fields: [
    { name: 'heading', type: 'text' },
  ],
}
