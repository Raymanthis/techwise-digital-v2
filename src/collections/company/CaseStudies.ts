import type { CollectionConfig } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, sampleFields, seedMetaFields, seoField, slugField } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  labels: { singular: 'Case study', plural: 'Case studies' },
  admin: {
    group: 'Company',
    useAsTitle: 'title',
    defaultColumns: ['title', 'client', 'sector', 'isSample', 'updatedAt'],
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
    {
      name: 'client',
      type: 'text',
      required: true,
      admin: { description: 'How the client is described, for example "A Manchester insurance broker".' },
    },
    {
      name: 'clientNamed',
      type: 'checkbox',
      defaultValue: false,
      label: 'Client may be named',
      admin: { description: 'Tick only if the client has agreed to be named publicly.' },
    },
    {
      name: 'clientApproval',
      type: 'checkbox',
      defaultValue: false,
      label: 'Client has approved this case study',
    },
    { name: 'sector', type: 'relationship', relationTo: 'industries' },
    { name: 'challenge', type: 'textarea' },
    { name: 'approach', type: 'textarea' },
    { name: 'solution', type: 'textarea' },
    {
      name: 'results',
      type: 'array',
      labels: { singular: 'Result', plural: 'Results' },
      fields: [
        { name: 'figure', type: 'text', required: true, admin: { description: 'For example "42%" or "3 days".' } },
        { name: 'label', type: 'text', required: true },
        {
          name: 'clientConfirmed',
          type: 'checkbox',
          defaultValue: false,
          label: 'Client has confirmed this figure',
        },
      ],
    },
    {
      name: 'quote',
      type: 'group',
      fields: [
        { name: 'text', type: 'textarea' },
        { name: 'role', type: 'text', admin: { description: 'Who said it, for example "Operations director".' } },
      ],
    },
    { name: 'platforms', type: 'relationship', relationTo: 'platforms', hasMany: true },
    { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'duration', type: 'text', admin: { description: 'For example "6 weeks".' } },
    seoField(),
    ...sampleFields(),
    provenanceField(),
    ...seedMetaFields(),
  ],
}
