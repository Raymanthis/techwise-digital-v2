import type { CollectionConfig } from 'payload'

import { adminOnly, hasAdminRole } from '../../access/roles'

export const WebhookEvents: CollectionConfig = {
  slug: 'webhook-events',
  labels: { singular: 'Webhook event', plural: 'Webhook events' },
  admin: {
    group: 'Training',
    useAsTitle: 'eventId',
    defaultColumns: ['eventId', 'type', 'receivedAt', 'processedAt', 'result'],
    hidden: ({ user }) => !hasAdminRole(user),
    description: 'Stripe events already handled, so a repeated delivery is never processed twice.',
  },
  access: {
    read: adminOnly,
    create: adminOnly,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    { name: 'eventId', type: 'text', required: true, unique: true, index: true },
    { name: 'type', type: 'text' },
    { name: 'receivedAt', type: 'date' },
    { name: 'processedAt', type: 'date' },
    { name: 'result', type: 'text' },
    { name: 'payload', type: 'json' },
  ],
}
