import type { Block } from 'payload'

export const serviceAccordionBlock: Block = {
  slug: 'serviceAccordion',
  interfaceName: 'ServiceAccordionBlock',
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true },
  ],
}
