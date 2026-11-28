import type { GlobalConfig } from 'payload'

import { adminOnly } from '../access/roles'
import { revalidateGlobalAfterChange } from '../lib/cms/revalidate'

export const Switches: GlobalConfig = {
  slug: 'switches',
  label: 'Switches',
  admin: { group: 'Site' },
  versions: { max: 50 },
  access: { read: () => true, update: adminOnly },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    { name: 'firstLoadScreen', type: 'checkbox', defaultValue: true, label: 'Show the first-load screen' },
    { name: 'assistant', type: 'checkbox', defaultValue: false, label: 'Show the website assistant' },
    { name: 'bookingOpen', type: 'checkbox', defaultValue: true, label: 'Course booking is open' },
    {
      name: 'bookingCutoffHours',
      type: 'number',
      defaultValue: 24,
      min: 0,
      admin: { description: 'Booking closes this many hours before a session starts.' },
    },
    { name: 'showSalaryDefault', type: 'checkbox', defaultValue: false, label: 'Show salaries on open roles by default' },
    {
      name: 'forms',
      type: 'group',
      label: 'Form routing',
      admin: { description: 'Staging uses the test inbox.' },
      fields: [
        { name: 'enquiryTo', type: 'email' },
        { name: 'trainingTo', type: 'email' },
        { name: 'careersTo', type: 'email' },
        {
          name: 'newsletterMode',
          type: 'select',
          defaultValue: 'store',
          options: [
            { label: 'Store in the admin', value: 'store' },
            { label: 'Send to the email provider', value: 'provider' },
          ],
        },
      ],
    },
  ],
}
