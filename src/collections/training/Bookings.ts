import { randomBytes } from 'node:crypto'

import { APIError } from 'payload'
import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'

import { adminOnly, trainingStaff } from '../../access/roles'
import { canTransition } from '../../lib/booking/transitions'
import { exportBookingsEndpoint } from './bookingsExport'

const enforceRules: CollectionBeforeChangeHook = ({ data, originalDoc, operation }) => {
  if (Array.isArray(data.attendees)) data.quantity = data.attendees.length

  if (operation === 'create') {
    if (!data.cancelToken) data.cancelToken = randomBytes(32).toString('hex')
    return data
  }

  const from = originalDoc?.status as string | undefined
  const to = data.status as string | undefined
  if (from && to && from !== to && !canTransition(from, to)) {
    throw new APIError(`A booking cannot move from "${from}" to "${to}".`, 400, null, true)
  }
  return data
}

export const Bookings: CollectionConfig = {
  slug: 'bookings',
  labels: { singular: 'Booking', plural: 'Bookings' },
  admin: {
    group: 'Training',
    useAsTitle: 'id',
    defaultColumns: ['session', 'buyer.name', 'quantity', 'status', 'createdAt'],
    description: 'Created by the website when someone books. Export a session as CSV from /api/bookings/export?session=<id>.',
  },
  access: {
    read: trainingStaff,
    create: () => false,
    update: trainingStaff,
    delete: adminOnly,
  },
  versions: { maxPerDoc: 50 },
  hooks: { beforeChange: [enforceRules] },
  endpoints: [exportBookingsEndpoint],
  fields: [
    { name: 'session', type: 'relationship', relationTo: 'sessions', required: true, index: true },
    {
      name: 'buyer',
      type: 'group',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'email', type: 'email', required: true },
        { name: 'phone', type: 'text' },
        { name: 'company', type: 'text' },
        { name: 'vatNumber', type: 'text', label: 'VAT number' },
        { name: 'invoiceRequested', type: 'checkbox', defaultValue: false },
      ],
    },
    {
      name: 'attendees',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'email', type: 'email', required: true },
      ],
    },
    {
      name: 'quantity',
      type: 'number',
      admin: { readOnly: true, description: 'Set automatically from the number of attendees.' },
    },
    { name: 'amount', type: 'number', min: 0, admin: { description: 'Total in pence.' } },
    { name: 'currency', type: 'text', defaultValue: 'gbp' },
    { name: 'termsAcceptedAt', type: 'date' },
    { name: 'termsVersion', type: 'text' },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'held',
      index: true,
      options: [
        { label: 'Held', value: 'held' },
        { label: 'Paid', value: 'paid' },
        { label: 'Cancelled', value: 'cancelled' },
        { label: 'Expired', value: 'expired' },
        { label: 'Refunded', value: 'refunded' },
        { label: 'Partially refunded', value: 'partially-refunded' },
      ],
    },
    { name: 'holdExpiresAt', type: 'date', index: true },
    { name: 'cancelToken', type: 'text', unique: true, index: true, hidden: true },
    { name: 'stripeCheckoutId', type: 'text', unique: true, index: true },
    { name: 'stripePaymentIntent', type: 'text' },
    {
      name: 'refunds',
      type: 'array',
      fields: [
        { name: 'amount', type: 'number', min: 0, admin: { description: 'In pence.' } },
        { name: 'attendeeIndex', type: 'number', min: 0 },
        { name: 'at', type: 'date' },
        { name: 'stripeRefundId', type: 'text' },
      ],
    },
    {
      name: 'emailsSent',
      type: 'array',
      fields: [
        { name: 'kind', type: 'text' },
        { name: 'at', type: 'date' },
      ],
    },
    { name: 'notes', type: 'textarea' },
  ],
}
