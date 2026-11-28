import type { CollectionConfig, FieldAccess } from 'payload'

import { adminOnly, contentEditors, isStaff } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { isStaging } from '../../lib/site-mode'
import { provenanceField, sampleFields, seedMetaFields } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

/** Figures are staff-only while sample on the live site; everyone sees them in staging. */
const figuresRead: FieldAccess = ({ req: { user }, doc }) => {
  if (isStaff(user)) return true
  if (isStaging()) return true
  return (doc as { isSample?: boolean | null } | undefined)?.isSample === false
}

export const SupportTiers: CollectionConfig = {
  slug: 'support-tiers',
  labels: { singular: 'Support tier', plural: 'Support tiers' },
  defaultSort: 'order',
  admin: {
    group: 'Catalogue',
    useAsTitle: 'name',
    defaultColumns: ['name', 'order', 'recommended', 'priceFrom', 'updatedAt'],
  },
  access: {
    read: publicRead('default', { drafts: true }),
    create: contentEditors,
    update: contentEditors,
    delete: adminOnly,
  },
  versions: { drafts: { autosave: false }, maxPerDoc: 50 },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'order', type: 'number', defaultValue: 0, index: true },
    { name: 'recommended', type: 'checkbox', defaultValue: false },
    { name: 'hoursOfCover', type: 'text', access: { read: figuresRead } },
    {
      name: 'responseTargets',
      type: 'group',
      access: { read: figuresRead },
      fields: [
        { name: 'p1', type: 'text', label: 'Priority 1' },
        { name: 'p2', type: 'text', label: 'Priority 2' },
        { name: 'p3', type: 'text', label: 'Priority 3' },
      ],
    },
    { name: 'accountManagement', type: 'checkbox', defaultValue: false },
    { name: 'quarterlyReview', type: 'checkbox', defaultValue: false },
    { name: 'proactiveMonitoring', type: 'checkbox', defaultValue: false },
    { name: 'securityAudit', type: 'checkbox', defaultValue: false },
    { name: 'priceFrom', type: 'text', access: { read: figuresRead } },
    provenanceField(),
    ...sampleFields(),
    ...seedMetaFields(),
  ],
}
