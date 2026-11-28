import type { Block } from 'payload'

export const upcomingSessionsBlock: Block = {
  slug: 'upcomingSessions',
  interfaceName: 'UpcomingSessionsBlock',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
    { name: 'limit', type: 'number', defaultValue: 3, min: 1 },
  ],
}
