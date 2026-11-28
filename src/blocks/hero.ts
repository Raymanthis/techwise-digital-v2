import type { Block } from 'payload'

export const heroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'photo',
      options: [
        { label: 'Photo', value: 'photo' },
        { label: 'Plain', value: 'plain' },
        { label: 'Split', value: 'split' },
      ],
    },
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'lead', type: 'textarea' },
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
    { name: 'image', type: 'upload', relationTo: 'media' },
  ],
}
