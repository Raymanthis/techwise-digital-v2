import type { Block } from 'payload'

export const tiersTableBlock: Block = {
  slug: 'tiersTable',
  interfaceName: 'TiersTableBlock',
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'tiers', type: 'relationship', relationTo: 'support-tiers', hasMany: true },
  ],
}
