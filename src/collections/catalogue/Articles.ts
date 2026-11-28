import type { CollectionConfig, FieldHook } from 'payload'

import { adminOnly, contentEditors } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { provenanceField, seedMetaFields, seoField, slugField } from '../../fields'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

const WORDS_PER_MINUTE = 220

/** Collects every text leaf from a Lexical editor state. */
function collectText(node: unknown, out: string[]): void {
  if (!node || typeof node !== 'object') return
  const n = node as { text?: unknown; children?: unknown; root?: unknown }
  if (typeof n.text === 'string') out.push(n.text)
  if (Array.isArray(n.children)) n.children.forEach((child) => collectText(child, out))
  if (n.root) collectText(n.root, out)
}

export function readingTimeFromBody(body: unknown): number {
  const parts: string[] = []
  collectText(body, parts)
  const words = parts.join(' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}

const computeReadingTime: FieldHook = ({ siblingData, data }) =>
  readingTimeFromBody((siblingData as { body?: unknown })?.body ?? (data as { body?: unknown })?.body)

export const Articles: CollectionConfig = {
  slug: 'articles',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'topic', 'publishedAt', 'updatedAt'],
    livePreview: {
      url: ({ data }) => `${process.env.NEXT_PUBLIC_SERVER_URL ?? ''}/insights/${data?.slug ?? ''}`,
    },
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
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    { name: 'topic', type: 'relationship', relationTo: 'topics', required: true },
    { name: 'platforms', type: 'relationship', relationTo: 'platforms', hasMany: true },
    { name: 'authorName', type: 'text', defaultValue: 'TechWise Digital team' },
    {
      name: 'authorMember',
      type: 'relationship',
      relationTo: 'team-members',
      admin: { description: 'Optional. Pick a team member to credit as the author instead of the name above.' },
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } } },
    { name: 'excerpt', type: 'textarea', maxLength: 200, admin: { description: 'Up to 200 characters.' } },
    { name: 'body', type: 'richText' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'readingTime',
      type: 'number',
      admin: { readOnly: true, position: 'sidebar', description: 'Minutes, worked out from the body at 220 words a minute.' },
      hooks: { beforeChange: [computeReadingTime] },
    },
    { name: 'relatedService', type: 'relationship', relationTo: 'services' },
    { name: 'relatedCourse', type: 'relationship', relationTo: 'courses' },
    seoField(),
    provenanceField(),
    ...seedMetaFields(),
  ],
}
