import type { CollectionConfig, Field } from 'payload'

import { adminOnly, contentOrTraining } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, sampleFields, seedMetaFields, seoField, slugField } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

const textList = (name: string, label: string, defaultValue?: { text: string }[]): Field => ({
  name,
  type: 'array',
  label,
  defaultValue,
  fields: [{ name: 'text', type: 'text', required: true }],
})

export const Courses: CollectionConfig = {
  slug: 'courses',
  labels: { singular: 'Course', plural: 'Courses' },
  admin: {
    group: 'Training',
    useAsTitle: 'title',
    defaultColumns: ['title', 'topic', 'level', 'format', 'basePrice', 'updatedAt'],
  },
  access: {
    read: publicRead('default', { drafts: true }),
    create: contentOrTraining,
    update: contentOrTraining,
    delete: adminOnly,
  },
  versions: { drafts: { autosave: false }, maxPerDoc: 50 },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    {
      type: 'row',
      fields: [
        {
          name: 'topic',
          type: 'select',
          required: true,
          index: true,
          options: [
            { label: 'AI', value: 'ai' },
            { label: 'Power Platform', value: 'power-platform' },
            { label: 'Azure', value: 'azure' },
            { label: 'Microsoft 365', value: 'microsoft-365' },
          ],
        },
        {
          name: 'level',
          type: 'select',
          required: true,
          options: [
            { label: 'Beginner', value: 'beginner' },
            { label: 'Intermediate', value: 'intermediate' },
            { label: 'Advanced', value: 'advanced' },
          ],
        },
        {
          name: 'format',
          type: 'select',
          required: true,
          defaultValue: 'live-online',
          options: [
            { label: 'Live online', value: 'live-online' },
            { label: 'On site', value: 'on-site' },
          ],
        },
      ],
    },
    {
      name: 'durationLabel',
      type: 'text',
      required: true,
      admin: { description: 'For example "2-hour workshop" or "5 days".' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'basePrice',
          type: 'number',
          required: true,
          min: 0,
          admin: { description: 'In pence, excluding VAT. £450.00 is entered as 45000.' },
        },
        {
          name: 'priceIsSample',
          type: 'checkbox',
          label: 'Sample price',
          defaultValue: true,
          admin: { description: 'While ticked, the course cannot be booked on the live site.' },
        },
      ],
    },
    { name: 'summary', type: 'textarea', required: true },
    textList('whoFor', 'Who it is for'),
    textList('outcomes', 'Outcomes'),
    {
      name: 'outline',
      type: 'array',
      label: 'Outline',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'items', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
      ],
    },
    textList('prerequisites', 'Prerequisites'),
    textList('included', "What's included", [
      { text: 'Live instructor-led training' },
      { text: 'Course materials' },
      { text: 'Certificate of completion' },
      { text: 'Post-training support' },
    ]),
    {
      name: 'related',
      type: 'relationship',
      relationTo: 'courses',
      hasMany: true,
      filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
      admin: { description: 'Other courses to suggest on this course page.' },
    },
    {
      name: 'trainer',
      type: 'relationship',
      relationTo: 'team-members',
      filterOptions: { isTrainer: { equals: true } },
      admin: { description: 'Only team members marked as trainers are listed.' },
    },
    { name: 'faqs', type: 'relationship', relationTo: 'faqs', hasMany: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    seoField(),
    provenanceField(),
    ...sampleFields(),
    ...seedMetaFields(),
  ],
}
