import type { Block } from 'payload'

export const familyMapBlock: Block = {
  slug: 'familyMap',
  interfaceName: 'FamilyMapBlock',
  labels: { singular: 'Product family', plural: 'Product families' },
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'platform',
      type: 'relationship',
      relationTo: 'platforms',
      required: true,
      admin: { description: 'The parent product, for example Power Platform. Its products and “also covers” list are shown.' },
    },
  ],
}
