import type { GlobalConfig } from 'payload'

import { contentEditors } from '../access/roles'
import { revalidateGlobalAfterChange } from '../lib/cms/revalidate'

const megaVisible = (_: unknown, siblingData: { megaKind?: string }) =>
  Boolean(siblingData?.megaKind) && siblingData.megaKind !== 'none'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header',
  admin: { group: 'Site' },
  versions: { max: 50 },
  access: { read: () => true, update: contentEditors },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      name: 'utility',
      type: 'group',
      label: 'Top strip',
      fields: [
        { name: 'showPhone', type: 'checkbox', defaultValue: true },
        { name: 'showEmail', type: 'checkbox', defaultValue: true },
        {
          name: 'notice',
          type: 'group',
          fields: [
            { name: 'text', type: 'text' },
            { name: 'linkLabel', type: 'text' },
            { name: 'href', type: 'text' },
          ],
        },
        { name: 'showLinkedIn', type: 'checkbox', defaultValue: true },
      ],
    },
    {
      name: 'nav',
      type: 'array',
      label: 'Main menu',
      labels: { singular: 'Menu item', plural: 'Menu items' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
        {
          name: 'megaKind',
          type: 'select',
          defaultValue: 'none',
          label: 'Large drop-down',
          admin: { description: 'The link columns are built automatically from the pages themselves.' },
          options: [
            { label: 'None', value: 'none' },
            { label: 'Services', value: 'services' },
            { label: 'Platforms', value: 'platforms' },
            { label: 'Industries', value: 'industries' },
            { label: 'Training', value: 'training' },
          ],
        },
        {
          name: 'mega',
          type: 'group',
          label: 'Drop-down details',
          admin: { condition: megaVisible },
          fields: [
            { name: 'introTitle', type: 'text' },
            { name: 'introLine', type: 'text' },
            { name: 'hubLabel', type: 'text' },
            { name: 'hubHref', type: 'text' },
            {
              name: 'featuredMode',
              type: 'select',
              defaultValue: 'auto',
              options: [
                { label: 'Automatic', value: 'auto' },
                { label: 'Manual', value: 'manual' },
              ],
            },
            { name: 'featuredTitle', type: 'text' },
            { name: 'featuredHref', type: 'text' },
            { name: 'featuredImage', type: 'upload', relationTo: 'media' },
            { name: 'featuredEyebrow', type: 'text' },
            { name: 'actionLabel', type: 'text' },
            { name: 'actionHref', type: 'text' },
          ],
        },
      ],
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Header button',
      fields: [
        { name: 'label', type: 'text' },
        { name: 'href', type: 'text' },
      ],
    },
  ],
}
