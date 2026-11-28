import type { Block } from 'payload'

export const latestArticlesBlock: Block = {
  slug: 'latestArticles',
  interfaceName: 'LatestArticlesBlock',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
    { name: 'limit', type: 'number', defaultValue: 3, min: 1 },
  ],
}
