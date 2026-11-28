import type { Field } from 'payload'

export function seedMetaFields(): Field[] {
  return [
    { name: 'seedKey', type: 'text', unique: true, index: true, admin: { hidden: true, readOnly: true } },
    { name: 'seedHash', type: 'text', admin: { hidden: true, readOnly: true } },
    { name: 'seededAt', type: 'date', admin: { hidden: true, readOnly: true } },
  ]
}
