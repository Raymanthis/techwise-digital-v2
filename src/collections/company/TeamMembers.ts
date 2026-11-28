import type { CollectionConfig, TextFieldSingleValidation } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, sampleFields, seedMetaFields, slugField } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

const validateLinkedIn: TextFieldSingleValidation = (value) => {
  if (typeof value !== 'string' || value.length === 0) return true
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error('protocol')
    return true
  } catch {
    return 'Enter a full web address, for example https://www.linkedin.com/in/name.'
  }
}

export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  labels: { singular: 'Team member', plural: 'Team members' },
  defaultSort: 'order',
  admin: {
    group: 'Company',
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'isTrainer', 'order', 'isSample', 'updatedAt'],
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
    { name: 'name', type: 'text', required: true },
    slugField('name'),
    { name: 'role', type: 'text', required: true, admin: { description: 'Job title, for example "Microsoft 365 consultant".' } },
    { name: 'bio', type: 'textarea', maxLength: 400, admin: { description: 'Up to 400 characters.' } },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'linkedin', type: 'text', validate: validateLinkedIn, admin: { description: 'Full LinkedIn address.' } },
    { name: 'expertise', type: 'text', hasMany: true, admin: { description: 'Short topics, one per entry.' } },
    { name: 'order', type: 'number', defaultValue: 100, admin: { description: 'Lower numbers appear first.' } },
    { name: 'isTrainer', type: 'checkbox', defaultValue: false, label: 'Is a trainer' },
    {
      name: 'trainerBio',
      type: 'textarea',
      admin: {
        description: 'Shown on training pages.',
        condition: (data) => Boolean(data?.isTrainer),
      },
    },
    ...sampleFields(),
    provenanceField(),
    ...seedMetaFields(),
  ],
}
