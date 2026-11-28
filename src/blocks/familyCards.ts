import type { Block } from 'payload'

export const familyCardsBlock: Block = {
  slug: 'familyCards',
  interfaceName: 'FamilyCardsBlock',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea', admin: { description: 'A short line under the heading.' } },
    {
      name: 'lines',
      type: 'group',
      label: 'Card lines',
      admin: { description: 'One short line under each card title.' },
      fields: [
        { name: 'consultingDelivery', type: 'text', maxLength: 80, label: 'Consulting & Delivery' },
        { name: 'managedServices', type: 'text', maxLength: 80, label: 'Managed Services' },
        { name: 'platforms', type: 'text', maxLength: 80, label: 'Platforms' },
        { name: 'training', type: 'text', maxLength: 80, label: 'Training' },
      ],
    },
  ],
}
