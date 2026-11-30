import type { Block } from 'payload'

export const scenarioSpotlightBlock: Block = {
  slug: 'scenarioSpotlight',
  interfaceName: 'ScenarioSpotlightBlock',
  labels: { singular: 'Example scenarios', plural: 'Example scenarios' },
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'The small caps label above the heading. Leave empty for none.' } },
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'industries',
      type: 'relationship',
      relationTo: 'industries',
      hasMany: true,
      maxRows: 3,
      admin: { description: 'Up to three sectors. The first example scenario of each is shown, labelled “Example scenario”, with a link to the sector.' },
    },
  ],
}
