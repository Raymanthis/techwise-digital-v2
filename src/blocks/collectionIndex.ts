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
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    { name: 'showFilters', type: 'checkbox', defaultValue: true },
  ],
}
