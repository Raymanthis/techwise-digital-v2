import type { Block } from 'payload'

export const platformRowBlock: Block = {
  slug: 'platformRow',
  interfaceName: 'PlatformRowBlock',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
  ],
}
