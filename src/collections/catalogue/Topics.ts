import type { CollectionConfig } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { slugField } from '../../fields'

export const Topics: CollectionConfig = {
  slug: 'topics',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'order', 'updatedAt'],
  },
  access: {
    read: publicRead('default'),
    create: contentEditors,
    update: contentEditors,
    delete: adminOnly,
  },
  versions: { maxPerDoc: 50 },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    { name: 'order', type: 'number', admin: { position: 'sidebar' } },
  ],
}
