import type { Field } from 'payload'

export function provenanceField(): Field {
  return {
    type: 'collapsible',
    label: 'Provenance',
    admin: { position: 'sidebar', initCollapsed: true },
    fields: [
      {
        name: 'provenance',
        type: 'group',
        fields: [
          {
            name: 'origin',
            type: 'select',
            options: [
              { label: 'Existing', value: 'existing' },
              { label: 'New', value: 'new' },
              { label: 'Sample', value: 'sample' },
              { label: 'Scenario', value: 'scenario' },
            ],
          },
          { name: 'source', type: 'text' },
          { name: 'note', type: 'textarea' },
        ],
      },
    ],
  }
}
