import type { Block } from 'payload'

export const factsGridBlock: Block = {
  slug: 'factsGrid',
  interfaceName: 'FactsGridBlock',
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'line', type: 'text' },
      ],
    },
  ],
}
