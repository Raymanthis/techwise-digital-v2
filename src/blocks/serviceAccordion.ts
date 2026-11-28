import type { Block } from 'payload'

export const serviceAccordionBlock: Block = {
  slug: 'serviceAccordion',
  interfaceName: 'ServiceAccordionBlock',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
    { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true },
  ],
}
