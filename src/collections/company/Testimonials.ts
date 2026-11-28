import type { CollectionConfig } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, sampleFields, seedMetaFields } from '../../fields'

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
    read: publicRead('hiddenUntilReal'),
    create: contentEditors,
    update: contentEditors,
    delete: adminOnly,
  },
  fields: [
    { name: 'quote', type: 'textarea', required: true, maxLength: 300, admin: { description: 'Up to 300 characters.' } },
    { name: 'name', type: 'text', admin: { description: 'Optional. Leave empty to keep the person anonymous.' } },
    { name: 'role', type: 'text' },
    {
      name: 'companyDescriptor',
      type: 'text',
      admin: { description: 'For example "A Cheshire accountancy firm".' },
    },
    // TODO (post-merge): replace with a relationship to `industries`.
    { name: 'sectorSlug', type: 'text', label: 'Sector (slug)' },
    // TODO (post-merge): replace with a relationship to `services`.
    { name: 'serviceSlug', type: 'text', label: 'Service (slug)' },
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
