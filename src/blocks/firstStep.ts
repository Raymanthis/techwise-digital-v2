import type { Block } from 'payload'

export const firstStepBlock: Block = {
  slug: 'firstStep',
  interfaceName: 'FirstStepBlock',
  labels: { singular: 'First step', plural: 'First steps' },
  fields: [
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'panel',
      options: [
        { label: 'Panel beside the heading', value: 'panel' },
        { label: 'Dark band with the three steps', value: 'band' },
        { label: 'Beside a photo', value: 'photo' },
      ],
    },
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
    {
      name: 'cta',
      type: 'group',
      label: 'Button',
      fields: [
        { name: 'label', type: 'text' },
        { name: 'href', type: 'text' },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { condition: (_, siblingData) => siblingData?.layout === 'photo', description: 'Without a photo the panel layout is used.' },
    },
  ],
}
