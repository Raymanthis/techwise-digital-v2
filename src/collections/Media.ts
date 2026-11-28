import path from 'path'
import { fileURLToPath } from 'url'
import type { CollectionConfig } from 'payload'

import { isSignedIn } from '../access'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/cms/revalidate'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
    create: isSignedIn,
    update: isSignedIn,
    delete: isSignedIn,
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'alt', type: 'text', required: true },
    { name: 'credit', type: 'text' },
    { name: 'licence', type: 'text' },
    { name: 'sourceUrl', type: 'text' },
    {
      name: 'isSample',
      type: 'checkbox',
      defaultValue: true,
      label: 'Sample (replace with a real photo)',
    },
  ],
  upload: {
    staticDir: path.resolve(dirname, '../../media'),
    focalPoint: true,
    imageSizes: [
      { name: 'thumb', width: 480, formatOptions: { format: 'webp' } },
      { name: 'card', width: 960, formatOptions: { format: 'webp' } },
      { name: 'hero', width: 1920, formatOptions: { format: 'webp' } },
    ],
  },
}
