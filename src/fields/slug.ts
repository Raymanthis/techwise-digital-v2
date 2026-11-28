import type { Field, FieldHook, TextFieldSingleValidation } from 'payload'

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const validateSlug: TextFieldSingleValidation = (value) => {
  if (typeof value !== 'string' || value.length === 0) return 'Slug is required.'
  // One or two digits look like a duplicate suffix ("-2"). Product names such as "microsoft-365" are fine.
  if (/-\d{1,2}$/.test(value)) {
    return 'Slug cannot end in a number suffix such as "-2". Choose a more descriptive slug.'
  }
  return true
}

export function slugField(source = 'title'): Field {
  const generate: FieldHook = ({ value, data, siblingData }) => {
    if (typeof value === 'string' && value.trim().length > 0) return value
    const from = (siblingData?.[source] ?? data?.[source]) as unknown
    return typeof from === 'string' ? slugify(from) : value
  }

  return {
    name: 'slug',
    type: 'text',
    required: true,
    unique: true,
    index: true,
    admin: {
      position: 'sidebar',
      description: `Generated from the ${source} when left empty. Changing it breaks existing links.`,
    },
    hooks: { beforeValidate: [generate] },
    validate: validateSlug,
  }
}
