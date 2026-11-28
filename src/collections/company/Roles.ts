import type { CollectionConfig } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, sampleFields, seedMetaFields, slugField } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

export const Roles: CollectionConfig = {
  slug: 'roles',
  labels: { singular: 'Open role', plural: 'Open roles' },
  admin: {
    group: 'Company',
    useAsTitle: 'title',
    defaultColumns: ['title', 'location', 'status', 'closingDate', 'isSample'],
  },
  versions: { drafts: { autosave: false }, maxPerDoc: 50 },
  access: {
    read: publicRead('hiddenUntilReal', { drafts: true }),
    create: contentEditors,
    update: contentEditors,
    delete: adminOnly,
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    { name: 'summary', type: 'textarea' },
    {
      name: 'responsibilities',
      type: 'array',
      labels: { singular: 'Responsibility', plural: 'Responsibilities' },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'requirements',
      type: 'array',
      labels: { singular: 'Requirement', plural: 'Requirements' },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    { name: 'salaryRange', type: 'text', admin: { description: 'For example "£32,000 to £38,000".' } },
    {
      name: 'showSalary',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Show the salary range on the public page.' },
    },
    { name: 'location', type: 'text' },
    { name: 'hybrid', type: 'checkbox', defaultValue: false, label: 'Hybrid working' },
    { name: 'closingDate', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
    {
      name: 'status',
      type: 'select',
      // Distinct enum name: the drafts system already owns "enum_roles_status" for `_status`.
      enumName: 'enum_roles_vacancy_status',
      dbName: 'vacancy_status',
      required: true,
      defaultValue: 'open',
      options: [
        { label: 'Open', value: 'open' },
        { label: 'Closed', value: 'closed' },
      ],
    },
    ...sampleFields(),
    provenanceField(),
    ...seedMetaFields(),
  ],
}
