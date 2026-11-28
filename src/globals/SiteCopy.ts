import type { Field, GlobalConfig } from 'payload'

import { contentEditors } from '../access/roles'
import { revalidateGlobalAfterChange } from '../lib/cms/revalidate'

const text = (name: string, label?: string, description?: string): Field => ({
  name,
  type: 'text',
  ...(label ? { label } : {}),
  ...(description ? { admin: { description } } : {}),
})
const area = (name: string, label?: string, description?: string): Field => ({
  name,
  type: 'textarea',
  ...(label ? { label } : {}),
  ...(description ? { admin: { description } } : {}),
})
const category = (name: string, label: string): Field => ({
  name,
  type: 'group',
  label,
  fields: [text('title'), area('line')],
})

/**
 * The small words the site's own parts use: the cookie notice and settings, the newsletter form, the 404 page,
 * the loaders and the labels on cards and buttons. Kept here so nothing on the public site is written in code.
 */
export const SiteCopy: GlobalConfig = {
  slug: 'site-copy',
  label: 'Site copy',
  admin: { group: 'Site', description: 'Words used by the site’s built-in parts: cookies, newsletter, page not found, loaders and labels.' },
  versions: { max: 50 },
  access: { read: () => true, update: contentEditors },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      name: 'cookieNotice',
      type: 'group',
      label: 'Cookie notice (first visit)',
      fields: [text('title'), area('body'), text('accept', 'Accept button'), text('reject', 'Reject button'), text('choose', 'Choose link')],
    },
    {
      name: 'cookiePrefs',
      type: 'group',
      label: 'Cookie settings',
      fields: [
        text('title'),
        category('necessary', 'Strictly necessary'),
        category('analytics', 'Analytics'),
        category('media', 'Embeds and media'),
        category('marketing', 'Marketing'),
        text('alwaysOn', '"Always on" tag'),
        text('rejectAll', 'Reject all button'),
        text('save', 'Save button'),
        text('acceptAll', 'Accept all button'),
        text('close', 'Close button (read out by screen readers)'),
      ],
    },
    {
      name: 'newsletter',
      type: 'group',
      label: 'Newsletter form',
      fields: [
        text('emailLabel', 'Email field label (read out by screen readers)'),
        text('placeholder'),
        text('button', 'Button label'),
        area('consent', 'Consent sentence', 'Write {privacy} where the link to the privacy notice goes.'),
        text('privacyLabel', 'Privacy link text'),
        text('privacyHref', 'Privacy link address'),
        text('success', 'Thank-you message'),
      ],
    },
    {
      name: 'notFound',
      type: 'group',
      label: 'Page not found (404)',
      fields: [
        text('eyebrow'),
        text('heading'),
        area('body'),
        {
          name: 'links',
          type: 'array',
          labels: { singular: 'Link', plural: 'Links' },
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'href', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'loaders',
      type: 'group',
      label: 'Loading screens',
      fields: [text('skip', 'First-load "Skip" label'), text('loading', 'Page loader label, before the page name')],
    },
    {
      name: 'labels',
      type: 'group',
      label: 'Labels on cards and buttons',
      admin: { description: 'Words in {braces} are filled in by the site.' },
      fields: [
        text('skipToContent', 'Skip link'),
        text('openMenu', 'Open menu button (read out)'),
        text('closeMenu', 'Close menu button (read out)'),
        text('menu', 'Mobile menu name (read out)'),
        text('homeLink', 'Logo link (read out)'),
        text('nextCourse', 'Hero course card', 'For example: Next course · {date}'),
        text('since', 'Founded proof item', 'For example: Since {year}'),
        text('reviews', 'Reviews proof item', '{rating}, {count} and {source} are filled in.'),
        text('exploreService', 'Service link', 'For example: Explore {title}'),
        text('step', 'Step label', 'For example: Step {n}'),
        text('caseStudy', 'Case study tag'),
        text('readCaseStudy', 'Case study link'),
        text('nextDate', 'Course card: date label'),
        text('duration', 'Course card: duration label'),
        text('seatsLeft', 'Seat meter', 'For example: {left} of {capacity} seats left'),
        text('seatsFull', 'Seat meter when full'),
        text('vat', 'Course card: price note'),
        text('enrol', 'Course card: bookable button'),
        text('waitlist', 'Course card: full button'),
        text('registerInterest', 'Course card: not yet bookable button'),
        text('registerInterestHref', 'Course card: not yet bookable link'),
        text('registerInterestNote', 'Course card: not yet bookable note'),
        text('readTime', 'Article reading time', 'For example: {n} min read'),
        text('allOf', 'Link to a whole section', 'For example: All {section}'),
      ],
    },
  ],
}
