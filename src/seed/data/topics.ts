import { slugify } from '../../fields/slug'
import type { SeedDoc } from '../core'

export const TOPIC_TITLES = [
  'Copilot',
  'Power Platform',
  'Business Central',
  'Microsoft 365',
  'Security',
  'AI development',
  'Azure',
  'Managed IT',
]

export function buildTopics(): SeedDoc[] {
  return TOPIC_TITLES.map((title, index) => {
    const slug = slugify(title)
    return {
      key: `topic:${slug}`,
      data: { title, slug, order: index + 1 },
      adopt: { field: 'slug', value: slug },
    }
  })
}
