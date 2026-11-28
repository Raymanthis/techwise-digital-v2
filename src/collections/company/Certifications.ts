import type { CollectionConfig } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, sampleFields, seedMetaFields } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

export const Certifications: CollectionConfig = {
  slug: 'certifications',
  labels: { singular: 'Certification', plural: 'Certifications' },
  admin: {
    group: 'Company',
    useAsTitle: 'title',
    defaultColumns: ['title', 'kind', 'issuer', 'count', 'validUntil', 'isSample'],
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
    {
      name: 'kind',
      type: 'select',
      required: true,
      defaultValue: 'staff-certification',
      options: [
        { label: 'Partner designation', value: 'partner-designation' },
        { label: 'Staff certification', value: 'staff-certification' },
        { label: 'Award', value: 'award' },
      ],
    },
    { name: 'title', type: 'text', required: true },
    { name: 'code', type: 'text', admin: { description: 'Exam or designation code, for example "MS-102".' } },
    { name: 'count', type: 'number', admin: { description: 'How many people hold it.' } },
    { name: 'issuer', type: 'text' },
    { name: 'evidenceUrl', type: 'text', admin: { description: 'Address of the public proof, if there is one.' } },
    { name: 'validUntil', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
    ...sampleFields(),
    provenanceField(),
    ...seedMetaFields(),
  ],
}
