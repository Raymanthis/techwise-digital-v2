import type { Field } from 'payload'

/** No hook clears isSample automatically: a person must untick it. */
export function sampleFields(): Field[] {
  return [
    {
      name: 'isSample',
      type: 'checkbox',
      label: 'Sample record',
      defaultValue: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: "Invented for staging. Untick only when this record is real (PRD: 'This is real').",
      },
    },
    {
      name: 'sampleNote',
      type: 'textarea',
      admin: {
        position: 'sidebar',
        condition: (data) => Boolean(data?.isSample),
      },
    },
  ]
}
