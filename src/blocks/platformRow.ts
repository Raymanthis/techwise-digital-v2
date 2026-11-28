import type { Block } from 'payload'

export const platformRowBlock: Block = {
  slug: 'platformRow',
  interfaceName: 'PlatformRowBlock',
  fields: [
    { name: 'heading', type: 'text' },
  ],
}
