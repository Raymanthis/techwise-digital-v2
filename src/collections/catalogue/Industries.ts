import type { CollectionConfig } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, seedMetaFields, seoField, slugField } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

export const Industries: CollectionConfig = {
  slug: 'industries',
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
        { label: 'Financial & Professional Services', value: 'financial-professional' },
        { label: 'Commerce & Industry', value: 'commerce-industry' },
        { label: 'Public & Social Sectors', value: 'public-social' },
      ],
    },
    { name: 'summary', type: 'textarea' },
    {
      name: 'icon',
      type: 'text',
      admin: { description: 'The name of a Lucide icon, for example "Landmark" or "Stethoscope".' },
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'challenges',
      type: 'array',
      minRows: 3,
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea' },
      ],
    },
    {
      name: 'scenarios',
      type: 'array',
      admin: { description: 'Shown on the page labelled "Example scenario".' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea' },
      ],
    },
    {
      name: 'compliance',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'body', type: 'textarea' },
        {
          name: 'requiresClientReview',
          type: 'checkbox',
          defaultValue: true,
          admin: { description: 'Untick once the client has confirmed this wording.' },
        },
      ],
    },
    { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true },
    { name: 'platforms', type: 'relationship', relationTo: 'platforms', hasMany: true },
    { name: 'faqs', type: 'relationship', relationTo: 'faqs', hasMany: true },
    { name: 'caseStudies', type: 'relationship', relationTo: 'case-studies', hasMany: true },
    { name: 'order', type: 'number', admin: { position: 'sidebar' } },
    seoField(),
    provenanceField(),
    ...seedMetaFields(),
  ],
}
