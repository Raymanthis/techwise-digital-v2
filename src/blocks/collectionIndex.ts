import type { Block } from 'payload'

export const collectionIndexBlock: Block = {
  slug: 'collectionIndex',
  interfaceName: 'CollectionIndexBlock',
  fields: [
    {
      name: 'collection',
      type: 'select',
      required: true,
      options: [
        { label: 'Services', value: 'services' },
        { label: 'Platforms', value: 'platforms' },
        { label: 'Industries', value: 'industries' },
        { label: 'Case studies', value: 'case-studies' },
        { label: 'Articles', value: 'articles' },
        { label: 'Roles', value: 'roles' },
      ],
    },
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'cards',
      options: [
        { label: 'Cards in groups', value: 'cards' },
        { label: 'Ruled lists in groups', value: 'index' },
        { label: 'Group tiles', value: 'tiles' },
      ],
    },
    { name: 'showFilters', type: 'checkbox', defaultValue: true, admin: { description: 'Services only: the filter by need above the cards.' } },
  ],
}
