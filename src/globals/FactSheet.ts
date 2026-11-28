import type { Field, FieldAccess, GlobalConfig } from 'payload'

import { contentEditors, isStaff } from '../access/roles'
import { FACT_RULES, type FactRule } from '../access/visibility'
import { isStaging } from '../lib/site-mode'
import { revalidateGlobalAfterChange } from '../lib/cms/revalidate'

type FactDef = { label: string; value: Field[] }

const text = (label: string): FactDef => ({ label, value: [{ name: 'value', type: 'text' }] })
const textarea = (label: string): FactDef => ({ label, value: [{ name: 'value', type: 'textarea' }] })

const lines = (label: string): FactDef => ({
  label,
  value: [
    {
      name: 'value',
      type: 'array',
      labels: { singular: 'Line', plural: 'Lines' },
      fields: [{ name: 'line', type: 'text', required: true }],
    },
  ],
})

/** The facts the site relies on, in plain English. Keys must match FACT_RULES. */
const FACTS: Record<string, FactDef> = {
  registeredName: text('Registered company name'),
  companyNumber: text('Company number'),
  registeredOffice: lines('Registered office address'),
  phoneMain: text('Main phone number'),
  phoneTraining: text('Training phone number'),
  emailEnquiries: text('Enquiries email'),
  emailTraining: text('Training email'),
  emailCareers: text('Careers email'),
  emailPrivacy: text('Privacy email'),
  legalLine: textarea('Legal line (footer small print)'),
  partnerStatus: text('Partner status'),
  partnerDesignations: {
    label: 'Partner designations',
    value: [
      {
        name: 'value',
        type: 'array',
        labels: { singular: 'Designation', plural: 'Designations' },
        fields: [
          { name: 'title', type: 'text', required: true },
          { name: 'issuer', type: 'text' },
        ],
      },
    ],
  },
  reviews: {
    label: 'Review rating',
    value: [
      {
        name: 'value',
        type: 'group',
        fields: [
          { name: 'source', type: 'text', admin: { description: 'For example "Google".' } },
          { name: 'rating', type: 'number', min: 0, max: 5 },
          { name: 'count', type: 'number', min: 0 },
          { name: 'asOf', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
        ],
      },
    ],
  },
  socials: {
    label: 'Social profiles',
    value: [
      {
        name: 'value',
        type: 'array',
        labels: { singular: 'Profile', plural: 'Profiles' },
        fields: [
          { name: 'network', type: 'text', required: true },
          { name: 'handle', type: 'text' },
          { name: 'href', type: 'text', required: true },
        ],
      },
    ],
  },
  teamSizeRange: text('Team size (for example "11 to 50")'),
  officeHours: text('Office hours'),
  milestones: {
    label: 'Company milestones',
    value: [
      {
        name: 'value',
        type: 'array',
        fields: [
          { name: 'year', type: 'number', required: true },
          { name: 'title', type: 'text', required: true },
          { name: 'body', type: 'textarea' },
        ],
      },
    ],
  },
  geo: {
    label: 'Map position',
    value: [
      {
        name: 'value',
        type: 'group',
        fields: [
          { name: 'lat', type: 'number' },
          { name: 'lng', type: 'number' },
        ],
      },
    ],
  },
}

const RULE_TEXT: Record<FactRule, string> = {
  mustBeReal: 'Must be real before go-live.',
  hiddenUntilReal: 'Hidden on the live site until real.',
  default: 'Shown wherever it is used.',
}

/**
 * Field-level read rule for a fact group. Anonymous visitors on the live site
 * cannot read a "hidden until real" fact that is still sample. "Must be real" facts
 * stay readable (the launch check enforces them). A missing flag counts as sample.
 */
export const factRead =
  (key: string): FieldAccess =>
  ({ req: { user }, doc }) => {
    if (isStaff(user)) return true
    if (isStaging()) return true
    if (FACT_RULES[key] !== 'hiddenUntilReal') return true
    const flag = (doc as Record<string, { isSample?: boolean | null } | undefined> | undefined)?.[key]?.isSample
    return flag === false
  }

const factGroup = (key: string, def: FactDef, sampleDefault: boolean): Field => ({
  name: key,
  type: 'group',
  label: def.label,
  access: { read: factRead(key) },
  admin: { description: RULE_TEXT[FACT_RULES[key] ?? 'default'] },
  fields: [
    ...def.value,
    {
      name: 'isSample',
      type: 'checkbox',
      defaultValue: sampleDefault,
      label: 'Sample (not yet real)',
      admin: { description: 'Untick once the value above is real.' },
    },
  ],
})

const plainKeys = new Set(['tradingAddress', 'foundedYear', 'tagline', 'workingLine'])

export const FactSheet: GlobalConfig = {
  slug: 'fact-sheet',
  label: 'Fact sheet',
  admin: { group: 'Site' },
  versions: { max: 50 },
  access: { read: () => true, update: contentEditors },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    ...Object.keys(FACTS)
      .filter((key) => !plainKeys.has(key))
      .map((key) => factGroup(key, FACTS[key], true)),
    factGroup('tradingAddress', lines('Trading address'), false),
    { name: 'foundedYear', type: 'number', label: 'Year founded' },
    { name: 'tagline', type: 'text' },
    { name: 'workingLine', type: 'text', label: 'Working line', admin: { description: 'The short line about how you work.' } },
  ],
}
