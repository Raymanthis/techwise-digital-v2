import type { Block } from 'payload'

export const familyCardsBlock: Block = {
  slug: 'familyCards',
  interfaceName: 'FamilyCardsBlock',
  fields: [
    { name: 'heading', type: 'text' },
  ],
}
