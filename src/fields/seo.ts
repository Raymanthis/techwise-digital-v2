import type { Field, TextareaFieldValidation } from 'payload'

export const validateSeoDescription: TextareaFieldValidation = (value) => {
  if (typeof value !== 'string' || value.length === 0) return true
  if (value.length < 150 || value.length > 160) {
    return `Meta description should be 150 to 160 characters (currently ${value.length}).`
  }
  return true
}

export function seoField(): Field {
  return {
    name: 'seo',
    type: 'group',
    label: 'SEO',
    fields: [
      { name: 'title', type: 'text', maxLength: 60, admin: { description: 'Up to 60 characters.' } },
      {
        name: 'description',
        type: 'textarea',
        validate: validateSeoDescription,
        admin: { description: '150 to 160 characters.' },
      },
      { name: 'focusPhrase', type: 'text' },
      { name: 'image', type: 'upload', relationTo: 'media' },
    ],
  }
}
