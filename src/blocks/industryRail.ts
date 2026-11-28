import type { Block } from 'payload'

export const industryRailBlock: Block = {
  slug: 'industryRail',
  interfaceName: 'IndustryRailBlock',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
  ],
}
