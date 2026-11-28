import type { CollectionConfig } from 'payload'

import { adminOnly, trainingStaff } from '../../access/roles'

export const Waitlist: CollectionConfig = {
  slug: 'waitlist',
  labels: { singular: 'Waitlist entry', plural: 'Waitlist' },
  admin: {
    group: 'Training',
    useAsTitle: 'email',
    defaultColumns: ['email', 'session', 'quantity', 'status', 'createdAt'],
  },
  access: {
    read: trainingStaff,
    create: () => false,
    update: trainingStaff,
    delete: adminOnly,
  },
  fields: [
    { name: 'session', type: 'relationship', relationTo: 'sessions', required: true, index: true },
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'quantity', type: 'number', defaultValue: 1, min: 1 },
    { name: 'notifiedAt', type: 'date' },
    { name: 'claimToken', type: 'text', hidden: true },
    { name: 'claimExpiresAt', type: 'date' },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'waiting',
      index: true,
      options: [
        { label: 'Waiting', value: 'waiting' },
        { label: 'Offered', value: 'offered' },
        { label: 'Claimed', value: 'claimed' },
        { label: 'Lapsed', value: 'lapsed' },
      ],
    },
  ],
}
