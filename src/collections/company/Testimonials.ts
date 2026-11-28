import type { CollectionConfig } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, sampleFields, seedMetaFields } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: { singular: 'Testimonial', plural: 'Testimonials' },
  admin: {
    group: 'Company',
    useAsTitle: 'quote',
    defaultColumns: ['quote', 'name', 'companyDescriptor', 'approvedForPublication', 'isSample'],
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
    { name: 'quote', type: 'textarea', required: true, maxLength: 300, admin: { description: 'Up to 300 characters.' } },
    { name: 'name', type: 'text', admin: { description: 'Optional. Leave empty to keep the person anonymous.' } },
    { name: 'role', type: 'text' },
    {
      name: 'companyDescriptor',
      type: 'text',
      admin: { description: 'For example "A Cheshire accountancy firm".' },
    },
    { name: 'sector', type: 'relationship', relationTo: 'industries' },
    { name: 'service', type: 'relationship', relationTo: 'services' },
    {
      name: 'approvedForPublication',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Tick once the person has agreed to this wording being published.' },
    },
    ...sampleFields(),
    provenanceField(),
    ...seedMetaFields(),
  ],
}
