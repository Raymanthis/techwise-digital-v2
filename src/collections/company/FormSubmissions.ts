import type { Access, CollectionConfig } from 'payload'

import { adminOnly, hasRole } from '../../access/roles'

const TRAINING_TYPES = ['team-training', 'waitlist']

/** Admins read everything; training managers read only training-related submissions. */
const readSubmissions: Access = ({ req: { user } }) => {
  if (hasRole(user, 'admin')) return true
  if (hasRole(user, 'training-manager')) return { type: { in: TRAINING_TYPES } }
  return false
}

export const FormSubmissions: CollectionConfig = {
  slug: 'form-submissions',
  labels: { singular: 'Form submission', plural: 'Form submissions' },
  admin: {
    group: 'Company',
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'type', 'status', 'createdAt'],
  },
  access: {
    read: readSubmissions,
    create: () => false,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      required: true,
      index: true,
      options: [
        { label: 'Enquiry', value: 'enquiry' },
        { label: 'Callback request', value: 'callback' },
        { label: 'Team training', value: 'team-training' },
        { label: 'Register interest', value: 'register-interest' },
        { label: 'Job application', value: 'application' },
        { label: 'Newsletter', value: 'newsletter' },
        { label: 'Waiting list', value: 'waitlist' },
        { label: 'Assistant hand-off', value: 'assistant-handoff' },
      ],
    },
    { name: 'name', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'phone', type: 'text' },
    { name: 'company', type: 'text' },
    { name: 'interest', type: 'text' },
    { name: 'message', type: 'textarea' },
    { name: 'payload', type: 'json', admin: { description: 'Any extra fields the form sent.' } },
    { name: 'pageUrl', type: 'text' },
    {
      name: 'consent',
      type: 'group',
      fields: [
        { name: 'privacy', type: 'checkbox', defaultValue: false, label: 'Agreed to the privacy notice' },
        { name: 'newsletter', type: 'checkbox', defaultValue: false, label: 'Agreed to the newsletter' },
      ],
    },
    { name: 'cv', type: 'upload', relationTo: 'private-files', label: 'CV' },
    { name: 'role', type: 'relationship', relationTo: 'roles', label: 'Role applied for' },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      index: true,
      options: [
        { label: 'New', value: 'new' },
        { label: 'In progress', value: 'in-progress' },
        { label: 'Done', value: 'done' },
        { label: 'Spam', value: 'spam' },
      ],
    },
    { name: 'routedTo', type: 'text', admin: { description: 'The inbox this was sent to.' } },
    { name: 'ip', type: 'text', label: 'IP address (hashed)', admin: { readOnly: true } },
    {
      name: 'ipHash',
      type: 'text',
      index: true,
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'A one-way code of the sender’s network address, used only to stop floods.',
      },
    },
  ],
}
