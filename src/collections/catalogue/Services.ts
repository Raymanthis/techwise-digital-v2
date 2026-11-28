import type { CollectionConfig } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, seedMetaFields, seoField, slugField } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

export const Services: CollectionConfig = {
  slug: 'services',
  defaultSort: 'order',
  admin: {
    group: 'Catalogue',
    useAsTitle: 'title',
    defaultColumns: ['title', 'group', 'order', 'updatedAt'],
  },
  access: {
    read: publicRead('default', { drafts: true }),
    create: contentEditors,
    update: contentEditors,
    delete: adminOnly,
  },
  versions: { drafts: { autosave: false }, maxPerDoc: 50 },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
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
    {
      name: 'supportTiers',
      type: 'relationship',
      relationTo: 'support-tiers',
      hasMany: true,
      admin: {
        description: 'The support tiers offered with this managed service.',
        condition: (data) => data?.group === 'managed-services',
      },
    },
    { name: 'caseStudies', type: 'relationship', relationTo: 'case-studies', hasMany: true },
    { name: 'courses', type: 'relationship', relationTo: 'courses', hasMany: true },
    { name: 'order', type: 'number', admin: { position: 'sidebar' } },
    seoField(),
    provenanceField(),
    ...seedMetaFields(),
  ],
}
