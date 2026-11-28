import type { GlobalConfig } from 'payload'

import { contentEditors } from '../access/roles'

export const SeoDefaults: GlobalConfig = {
  slug: 'seo-defaults',
  label: 'SEO defaults',
  admin: { group: 'Site' },
  versions: { max: 50 },
  access: { read: () => true, update: contentEditors },
  fields: [
    { name: 'siteName', type: 'text' },
    { name: 'titleTemplate', type: 'text', admin: { description: 'Use %s where the page title goes, for example "%s | TechWise Digital".' } },
    { name: 'defaultDescription', type: 'textarea' },
    {
      name: 'shareCard',
      type: 'group',
      fields: [
        { name: 'headline', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
