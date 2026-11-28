import type { CollectionBeforeValidateHook, CollectionConfig } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { pageBlocks } from '../../blocks/registry'
import { provenanceField, seedMetaFields, seoField, slugField } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

const MAX_DEPTH = 8

/** Builds `path` from the parent chain: `/` for home, otherwise `/parent/child`. */
const computePath: CollectionBeforeValidateHook = async ({ data, originalDoc, req }) => {
  if (!data) return data
  const slug = (data.slug ?? originalDoc?.slug) as string | undefined
  if (!slug) return data
  const parentRaw = 'parent' in data ? data.parent : originalDoc?.parent
  const parentId = parentRaw && typeof parentRaw === 'object' ? (parentRaw as { id: number | string }).id : parentRaw
  const selfId = originalDoc?.id as number | string | undefined

  const segments = [slug]
  let nextId = parentId as number | string | null | undefined
  for (let depth = 0; nextId && depth < MAX_DEPTH; depth++) {
    if (selfId !== undefined && String(nextId) === String(selfId)) {
      throw new Error('A page cannot be its own ancestor.')
    }
    const parent = await req.payload.findByID({
      collection: 'pages',
      id: nextId,
      depth: 0,
      draft: true,
      req,
    })
    segments.unshift(parent.slug)
    nextId = (parent.parent as number | string | null | undefined) ?? null
  }
  data.path = slug === 'home' && !parentId ? '/' : `/${segments.join('/')}`
  return data
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'path', 'updatedAt'],
    livePreview: {
      url: ({ data }) => `${process.env.NEXT_PUBLIC_SERVER_URL ?? ''}${data?.path ?? '/'}`,
    },
  },
  access: {
    read: publicRead('default', { drafts: true }),
    create: contentEditors,
    update: contentEditors,
    delete: adminOnly,
  },
  versions: { drafts: { autosave: false }, maxPerDoc: 50 },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete], beforeValidate: [computePath] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    {
      name: 'parent',
      type: 'relationship',
      relationTo: 'pages',
      filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
      admin: { position: 'sidebar', description: 'Nests this page under another, for example Training above Teams.' },
    },
    {
      name: 'path',
      type: 'text',
      unique: true,
      index: true,
      admin: { readOnly: true, position: 'sidebar', description: 'Worked out from the parent and the slug.' },
    },
    { name: 'layout', type: 'blocks', blocks: pageBlocks },
    seoField(),
    provenanceField(),
    ...seedMetaFields(),
  ],
}
