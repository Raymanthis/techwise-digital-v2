import type { Block } from 'payload'

export const mapBlock: Block = {
  slug: 'map',
  interfaceName: 'MapBlock',
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'showContact', type: 'checkbox', defaultValue: false, label: 'Show contact details' },
  ],
}
