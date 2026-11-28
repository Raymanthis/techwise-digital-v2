import type { CollectionConfig } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { slugField } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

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
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    { name: 'order', type: 'number', admin: { position: 'sidebar' } },
  ],
}
