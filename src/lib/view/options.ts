import 'server-only'

import type { CollectionConfig, Field } from 'payload'

import { Industries } from '../../collections/catalogue/Industries'
import { Platforms } from '../../collections/catalogue/Platforms'
import { Services } from '../../collections/catalogue/Services'
import { Courses } from '../../collections/training/Courses'

type Option = { label: string; value: string }

function findField(fields: Field[], name: string): Field | undefined {
  for (const field of fields) {
    if ('name' in field && field.name === name) return field
    if ('fields' in field && Array.isArray(field.fields) && !('name' in field && field.name)) {
      const hit = findField(field.fields, name)
      if (hit) return hit
    }
    if (field.type === 'tabs') {
      for (const tab of field.tabs) {
        const hit = findField(tab.fields, name)
        if (hit) return hit
      }
    }
  }
  return undefined
}

/** A select's options; `name` may be a path into a named array or group, e.g. `whatWeDo.verb`. */
function optionsOf(collection: CollectionConfig, name: string): Option[] {
  const [head, ...rest] = name.split('.')
  let field = findField(collection.fields, head)
  for (const part of rest) field = field && 'fields' in field && Array.isArray(field.fields) ? findField(field.fields, part) : undefined
  if (!field || field.type !== 'select') return []
  return field.options.map((o) => (typeof o === 'string' ? { label: o, value: o } : { label: String(o.label), value: o.value }))
}

/**
 * Select-field labels exactly as the editors see them in the admin (one source for the words, the collection
 * config). Order follows the config, which is also the order groups are shown in.
 */
export const OPTIONS = {
  serviceGroup: optionsOf(Services, 'group'),
  serviceNeed: optionsOf(Services, 'needs'),
  platformVerb: optionsOf(Platforms, 'whatWeDo.verb'),
  platformFamily: optionsOf(Platforms, 'family'),
  industryGroup: optionsOf(Industries, 'group'),
  courseTopic: optionsOf(Courses, 'topic'),
  courseLevel: optionsOf(Courses, 'level'),
  courseFormat: optionsOf(Courses, 'format'),
}

export const optionLabel = (options: Option[], value: string | null | undefined): string | undefined =>
  value ? options.find((o) => o.value === value)?.label : undefined
