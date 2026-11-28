import type { GlobalConfig } from 'payload'

import { contentEditors } from '../access/roles'
import { revalidateGlobalAfterChange } from '../lib/cms/revalidate'

export const HowWeWork: GlobalConfig = {
  slug: 'how-we-work',
  label: 'How we work',
  admin: { group: 'Site' },
  versions: { max: 50 },
  access: { read: () => true, update: contentEditors },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      name: 'steps',
      type: 'array',
      minRows: 3,
      maxRows: 3,
      labels: { singular: 'Step', plural: 'Steps' },
      admin: { description: 'Exactly three steps.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'summary', type: 'textarea' },
        { name: 'whatHappens', type: 'textarea' },
        { name: 'whatYouGet', type: 'textarea' },
        { name: 'howLong', type: 'text' },
        { name: 'whoIsInvolved', type: 'text' },
      ],
    },
    {
      name: 'addOns',
      type: 'array',
      labels: { singular: 'Add-on', plural: 'Add-ons' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'line', type: 'text' },
      ],
    },
    {
      name: 'workingWithUs',
      type: 'array',
      labels: { singular: 'Point', plural: 'Working with us' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea' },
      ],
    },
  ],
}
