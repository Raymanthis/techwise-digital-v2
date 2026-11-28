import type { Block } from 'payload'

export const richTextBlock: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'prose',
      options: [
        { label: 'Prose', value: 'prose' },
        { label: 'Statement', value: 'statement' },
      ],
    },
    { name: 'content', type: 'richText' },
  ],
}
