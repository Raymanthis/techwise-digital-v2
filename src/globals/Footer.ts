import type { GlobalConfig } from 'payload'

import { contentEditors } from '../access/roles'
import { revalidateGlobalAfterChange } from '../lib/cms/revalidate'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
  admin: { group: 'Site' },
  versions: { max: 50 },
  access: { read: () => true, update: contentEditors },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      name: 'newsletter',
      type: 'group',
      fields: [
        { name: 'eyebrow', type: 'text' },
        { name: 'heading', type: 'text' },
      ],
    },
    {
      name: 'columns',
      type: 'array',
      labels: { singular: 'Column', plural: 'Columns' },
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'source',
          type: 'select',
          required: true,
          defaultValue: 'company',
          admin: { description: 'Services, platforms and industries fill themselves in from the pages.' },
          options: [
            { label: 'Services', value: 'services' },
            { label: 'Platforms', value: 'platforms' },
            { label: 'Industries', value: 'industries' },
            { label: 'Company (links below)', value: 'company' },
          ],
        },
        { name: 'limit', type: 'number', min: 1, admin: { description: 'Most links to show.' } },
        {
          name: 'links',
          type: 'array',
          admin: { condition: (_, sibling) => sibling?.source === 'company' },
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'href', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'legalLinks',
      type: 'array',
      labels: { singular: 'Link', plural: 'Legal links' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
  ],
}
