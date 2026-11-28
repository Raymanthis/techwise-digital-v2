import type { CollectionConfig, FieldHook, TextField } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, seedMetaFields, seoField, slugField } from '../../fields'

/**
 * Services drop "&" from their slug (taxonomy URLs such as /services/software-development-integrations),
 * whereas the shared slugify turns it into "and". Only the generation differs; validation is the shared one.
 */
const generateServiceSlug: FieldHook = ({ value, data, siblingData }) => {
  if (typeof value === 'string' && value.trim().length > 0) return value
  const from = (siblingData?.title ?? data?.title) as unknown
  if (typeof from !== 'string') return value
  return from
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const serviceSlug: TextField = {
  ...(slugField('title') as TextField),
  hooks: { beforeValidate: [generateServiceSlug] },
}

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    group: 'Catalogue',
    useAsTitle: 'title',
    defaultColumns: ['title', 'group', 'order', 'updatedAt'],
  },
  access: {
    read: publicRead('default'),
    create: contentEditors,
    update: contentEditors,
    delete: adminOnly,
  },
  versions: { drafts: { autosave: false }, maxPerDoc: 50 },
  fields: [
    { name: 'title', type: 'text', required: true },
    serviceSlug,
    {
      name: 'group',
      type: 'select',
      options: [
        { label: 'Consulting & Delivery', value: 'consulting-delivery' },
        { label: 'Managed Services', value: 'managed-services' },
      ],
    },
    {
      name: 'needs',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Build something new', value: 'build-new' },
        { label: 'Improve what we have', value: 'improve' },
        { label: 'Keep it running', value: 'keep-running' },
        { label: 'Skill up my team', value: 'skill-up' },
      ],
    },
    { name: 'outcome', type: 'text', admin: { description: 'The one-line outcome this service delivers.' } },
    {
      name: 'navSummary',
      type: 'text',
      maxLength: 70,
      admin: { description: 'Short line shown in the navigation. Up to 70 characters.' },
    },
    {
      name: 'icon',
      type: 'text',
      admin: { description: 'The name of a Lucide icon, for example "Cloud" or "ShieldCheck".' },
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'isThisYou',
      type: 'array',
      label: 'Is this you?',
      minRows: 3,
      maxRows: 4,
      admin: { description: 'Three or four short statements a visitor will recognise.' },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'deliverables',
      type: 'array',
      minRows: 4,
      maxRows: 8,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'line', type: 'text' },
      ],
    },
    {
      name: 'deliverySteps',
      type: 'array',
      minRows: 3,
      maxRows: 3,
      admin: { description: 'Exactly three steps.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea' },
        { name: 'duration', type: 'text' },
        {
          name: 'durationConfirmed',
          type: 'checkbox',
          defaultValue: false,
          admin: { description: 'The duration is only shown on the site once this is ticked.' },
        },
      ],
    },
    {
      name: 'engagementOptions',
      type: 'array',
      maxRows: 3,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea' },
        { name: 'cta', type: 'text', label: 'Button label' },
      ],
    },
    { name: 'technologies', type: 'text', hasMany: true, admin: { description: 'For example "Next.js".' } },
    { name: 'platforms', type: 'relationship', relationTo: 'platforms', hasMany: true },
    { name: 'industries', type: 'relationship', relationTo: 'industries', hasMany: true },
    { name: 'faqs', type: 'relationship', relationTo: 'faqs', hasMany: true },
    { name: 'order', type: 'number', admin: { position: 'sidebar' } },
    seoField(),
    provenanceField(),
    ...seedMetaFields(),
  ],
}
