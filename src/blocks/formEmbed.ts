import type { Block } from 'payload'

export const formEmbedBlock: Block = {
  slug: 'formEmbed',
  interfaceName: 'FormEmbedBlock',
  fields: [
    {
      name: 'form',
      type: 'select',
      required: true,
      options: [
        { label: 'Enquiry', value: 'enquiry' },
        { label: 'Callback', value: 'callback' },
        { label: 'Team training', value: 'team-training' },
        { label: 'Register interest', value: 'register-interest' },
      ],
    },
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
  ],
}
