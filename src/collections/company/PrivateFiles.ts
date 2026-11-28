import type { CollectionConfig } from 'payload'

import { adminOnly } from '../../access/roles'

/**
 * Private uploads (for example CVs). Files live outside the public media folder.
 * Created by server code only: there is no create access over REST or the admin.
 */
export const PrivateFiles: CollectionConfig = {
  slug: 'private-files',
  labels: { singular: 'Private file', plural: 'Private files' },
  admin: { group: 'Company', useAsTitle: 'filename', defaultColumns: ['filename', 'mimeType', 'filesize', 'createdAt'] },
  access: {
    read: adminOnly,
    create: () => false,
    update: adminOnly,
    delete: adminOnly,
  },
  upload: {
    staticDir: 'private/uploads',
    mimeTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ],
  },
  fields: [],
}
