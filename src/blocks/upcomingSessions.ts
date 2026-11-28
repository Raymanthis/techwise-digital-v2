import type { Block } from 'payload'

export const upcomingSessionsBlock: Block = {
  slug: 'upcomingSessions',
  interfaceName: 'UpcomingSessionsBlock',
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'limit', type: 'number', defaultValue: 3, min: 1 },
  ],
}
