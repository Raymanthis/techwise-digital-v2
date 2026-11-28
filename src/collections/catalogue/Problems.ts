import type { CollectionConfig, RelationshipFieldSingleValidation } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, seedMetaFields } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

const EXACTLY_ONE = 'Choose either a service or a platform as the fix, not both and not neither.'

const exactlyOneFix: RelationshipFieldSingleValidation = (_value, { data }) => {
  const d = (data ?? {}) as { fixService?: unknown; fixPlatform?: unknown }
  const hasService = Boolean(d.fixService)
  const hasPlatform = Boolean(d.fixPlatform)
  return hasService !== hasPlatform ? true : EXACTLY_ONE
}

export const Problems: CollectionConfig = {
  slug: 'problems',
  defaultSort: 'order',
  admin: {
    group: 'Catalogue',
    useAsTitle: 'statement',
    defaultColumns: ['statement', 'showOnHome', 'order', 'updatedAt'],
  },
  access: {
    read: publicRead('default'),
    create: contentEditors,
    update: contentEditors,
    delete: adminOnly,
  },
  versions: false,
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    {
      name: 'statement',
      type: 'text',
      required: true,
      admin: { description: 'For example "Our sales team lives in spreadsheets."' },
    },
    { name: 'fixService', type: 'relationship', relationTo: 'services', validate: exactlyOneFix },
    { name: 'fixPlatform', type: 'relationship', relationTo: 'platforms', validate: exactlyOneFix },
    { name: 'industries', type: 'relationship', relationTo: 'industries', hasMany: true },
    { name: 'showOnHome', type: 'checkbox', defaultValue: false },
    { name: 'order', type: 'number', admin: { position: 'sidebar' } },
    provenanceField(),
    ...seedMetaFields(),
  ],
}
