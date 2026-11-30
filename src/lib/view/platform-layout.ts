/*
 * The planned section sequence of each platform page (inner-pages plan §4). The page builds a section when the
 * record has the content for it and leaves the rest out; the surfaces then come from `allocateSurfaces`, with the
 * ink-preferring bands marked by `wantsInk`. A platform with no entry takes its family's default, so a new record
 * gets a sensible page without anyone touching this file.
 */

export type PlatformSection =
  /** FM — Power Platform and its products (parents only). */
  | { kind: 'family' }
  /** PR · link — problems this platform fixes. */
  | { kind: 'problems' }
  /** U — what it is for: `answer` (PR answer rows), `grid` (SG signs, two across) or `pairs` (RG ruled pairs). */
  | { kind: 'uses'; as: 'answer' | 'grid' | 'pairs' }
  /** W — what we do with it: `commands` (VR), `accordion` (SA plain) or `icons` (RG icons). Ink where `ink` is set. */
  | { kind: 'doing'; as: 'commands' | 'accordion' | 'icons'; ink?: boolean }
  /** S — where to start: `panel` (FS panel), `band` (FS band, on ink) or `cta` (a closing-call band). */
  | { kind: 'start'; as: 'panel' | 'band' | 'cta' }
  /** N — sectors that use it (IX lists). */
  | { kind: 'sectors' }
  /** R — related courses and guides as a band of their own (with fewer than two items they sit inside U). */
  | { kind: 'learn' }
  /** Q — FAQs: `split` (sticky heading) or `stacked`. */
  | { kind: 'faqs'; as: 'split' | 'stacked' }
  /** E — the enquiry form. */
  | { kind: 'enquire' }

export type PlatformKind = PlatformSection['kind']

const uses = (as: 'answer' | 'grid' | 'pairs'): PlatformSection => ({ kind: 'uses', as })
const doing = (as: 'commands' | 'accordion' | 'icons', ink = false): PlatformSection => ({ kind: 'doing', as, ink })
const start = (as: 'panel' | 'band' | 'cta'): PlatformSection => ({ kind: 'start', as })
const faqs = (as: 'split' | 'stacked'): PlatformSection => ({ kind: 'faqs', as })
const family: PlatformSection = { kind: 'family' }
const problems: PlatformSection = { kind: 'problems' }
const sectors: PlatformSection = { kind: 'sectors' }
const learn: PlatformSection = { kind: 'learn' }
const enquire: PlatformSection = { kind: 'enquire' }

const SEQUENCES: Record<string, PlatformSection[]> = {
  'microsoft-365': [uses('answer'), doing('commands', true), start('cta'), sectors, faqs('split'), enquire],
  'microsoft-copilot': [start('panel'), uses('grid'), doing('commands', true), faqs('split'), enquire],
  sharepoint: [uses('grid'), doing('accordion', true), start('cta'), sectors, faqs('split'), enquire],
  'dynamics-365': [problems, uses('pairs'), doing('commands', true), start('cta'), faqs('stacked'), enquire],
  'business-central': [uses('pairs'), start('band'), doing('commands'), faqs('stacked'), enquire],
  'power-platform': [family, uses('answer'), doing('commands', true), start('panel'), learn, faqs('split'), enquire],
  'power-apps': [problems, uses('grid'), doing('icons'), start('band'), learn, faqs('stacked'), enquire],
  'power-bi': [uses('answer'), start('band'), doing('commands'), faqs('stacked'), enquire],
  azure: [uses('pairs'), doing('commands', true), start('cta'), faqs('stacked'), enquire],
  'azure-devops': [uses('grid'), start('band'), doing('icons'), faqs('stacked'), enquire],
  dotnet: [uses('answer'), doing('accordion', true), start('cta'), sectors, faqs('split'), enquire],
}

/** Defaults for a platform the table does not name, by its family (the fallback is Modern Work's). */
const FAMILY_DEFAULTS: Record<string, PlatformSection[]> = {
  'modern-work': [uses('answer'), doing('commands', true), start('cta'), sectors, faqs('split'), enquire],
  'business-applications': [problems, uses('pairs'), doing('commands', true), start('cta'), learn, faqs('stacked'), enquire],
  'cloud-development': [uses('grid'), start('band'), doing('icons'), faqs('stacked'), enquire],
}

/** The planned sequence for a platform, keyed by slug, with its family's default for a record not in the table. */
export function platformSequence(slug: string, familyKey?: string | null): PlatformSection[] {
  const own = SEQUENCES[slug]
  if (own) return own
  return (familyKey && FAMILY_DEFAULTS[familyKey]) || FAMILY_DEFAULTS['modern-work']
}

/** Whether a section asks for the ink surface (the allocator grants it only where neither neighbour is ink). */
export function wantsInk(section: PlatformSection): boolean {
  return (section.kind === 'doing' && Boolean(section.ink)) || (section.kind === 'start' && section.as === 'band')
}

/** The platforms the table plans, in menu order. */
export const PLANNED_PLATFORMS = Object.keys(SEQUENCES)
