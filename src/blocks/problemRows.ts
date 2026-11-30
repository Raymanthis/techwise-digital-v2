import type { Block } from 'payload'

export const problemRowsBlock: Block = {
  slug: 'problemRows',
  interfaceName: 'ProblemRowsBlock',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
    {
      name: 'source',
      type: 'select',
      defaultValue: 'home',
      options: [
        { label: 'Problems marked for the home page', value: 'home' },
        { label: 'Problems a service fixes', value: 'services' },
        { label: 'Problems a platform fixes', value: 'platforms' },
      ],
    },
    { name: 'limit', type: 'number', min: 1 },
  ],
}
