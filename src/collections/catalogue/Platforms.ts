import type { CollectionConfig } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, seedMetaFields, seoField, slugField } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

export const Platforms: CollectionConfig = {
  slug: 'platforms',
  defaultSort: 'order',
  admin: {
    group: 'Catalogue',
    useAsTitle: 'title',
    defaultColumns: ['title', 'family', 'order', 'updatedAt'],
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
      name: 'family',
      type: 'select',
      options: [
        { label: 'Modern Work', value: 'modern-work' },
        { label: 'Business Applications', value: 'business-applications' },
        { label: 'Cloud & Development', value: 'cloud-development' },
      ],
    },
    { name: 'outcome', type: 'text', admin: { description: 'The one-line outcome this platform delivers.' } },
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
      name: 'uses',
      type: 'array',
      minRows: 3,
      maxRows: 5,
      fields: [
        { name: 'problem', type: 'text', required: true },
        { name: 'line', type: 'text' },
      ],
    },
    {
      name: 'whatWeDo',
      type: 'array',
      fields: [
        {
          name: 'verb',
          type: 'select',
          required: true,
          options: [
            { label: 'Implement', value: 'implement' },
            { label: 'Migrate', value: 'migrate' },
            { label: 'Build', value: 'build' },
            { label: 'Support', value: 'support' },
            { label: 'Train', value: 'train' },
          ],
        },
        { name: 'line', type: 'text' },
        { name: 'service', type: 'relationship', relationTo: 'services' },
      ],
    },
    {
      name: 'whereToStart',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'body', type: 'textarea' },
        { name: 'ctaLabel', type: 'text', label: 'Button label' },
      ],
    },
    {
      name: 'parent',
      type: 'relationship',
      relationTo: 'platforms',
      filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
      admin: { description: 'Set when this platform sits under another, for example Power Apps under Power Platform.' },
    },
    {
      name: 'alsoCovers',
      type: 'text',
      hasMany: true,
      admin: { description: 'Related products covered on this page, for example "Power Automate".' },
    },
    { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true },
    { name: 'faqs', type: 'relationship', relationTo: 'faqs', hasMany: true },
    { name: 'courses', type: 'relationship', relationTo: 'courses', hasMany: true },
    { name: 'articles', type: 'relationship', relationTo: 'articles', hasMany: true },
    { name: 'order', type: 'number', admin: { position: 'sidebar' } },
    seoField(),
    provenanceField(),
    ...seedMetaFields(),
  ],
}
