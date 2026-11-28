import type { Block } from 'payload'

export const problemRowsBlock: Block = {
  slug: 'problemRows',
  interfaceName: 'ProblemRowsBlock',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
    { name: 'limit', type: 'number', min: 1 },
  ],
}
