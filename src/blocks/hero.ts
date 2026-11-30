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
    {
      name: 'jump',
      type: 'select',
      label: 'Jump list',
      defaultValue: 'none',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Service groups', value: 'serviceGroups' },
        { label: 'Platform families', value: 'platformFamilies' },
        { label: 'Industry groups', value: 'industryGroups' },
      ],
      admin: {
        description: 'Plain and split heroes only: a short list beside the title that jumps to each group further down, with how many pages it holds.',
        condition: (_, siblingData) => siblingData?.variant !== 'photo',
      },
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
