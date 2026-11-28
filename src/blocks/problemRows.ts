import type { Block } from 'payload'

export const problemRowsBlock: Block = {
  slug: 'problemRows',
  interfaceName: 'ProblemRowsBlock',
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'limit', type: 'number', min: 1 },
  ],
}
