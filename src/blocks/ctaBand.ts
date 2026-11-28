import type { Block } from 'payload'

export const ctaBandBlock: Block = {
  slug: 'ctaBand',
  interfaceName: 'CtaBandBlock',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
    { name: 'body', type: 'textarea' },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'The photo behind the band. Without one the band is drawn on paper.' },
    },
    {
      name: 'primaryCta',
      type: 'group',
      label: 'Primary button',
      fields: [
        { name: 'label', type: 'text' },
        { name: 'href', type: 'text' },
      ],
    },
    {
      name: 'secondaryCta',
      type: 'group',
      label: 'Secondary button',
      fields: [
        { name: 'label', type: 'text' },
        { name: 'href', type: 'text' },
      ],
    },
  ],
}
