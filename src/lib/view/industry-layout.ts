/**
 * The planned section sequence of each industry page (inner-pages plan §5): which sections come in which order, and
 * which variant of its pattern each one uses, so sibling pages read differently. Pure data — the page filters the
 * sequence by what the record actually holds (and, on the live site, by what may be shown) and gives every
 * remaining section its surface. A record without an entry here takes its group's default.
 *
 * Sections: `challenges` (C), `scenarios` (X, the signature), `compliance` (L), `fit` (V/P: services and platforms),
 * `work` (R, a case study), `faqs` (Q) and `enquire` (E).
 */
export type IndustrySectionCode = 'challenges' | 'scenarios' | 'compliance' | 'fit' | 'work' | 'faqs' | 'enquire'

export type IndustrySection =
  | { code: 'challenges'; variant: 'pairs' | 'answer' | 'plain'; ink?: boolean }
  | { code: 'scenarios'; variant: 'ledger' | 'switch'; ink?: boolean }
  | { code: 'compliance'; variant: 'rows' | 'boxed' }
  | { code: 'fit'; variant: 'lists' | 'icons' }
  | { code: 'work'; variant: 'single' }
  | { code: 'faqs'; variant: 'split' }
  | { code: 'enquire'; variant: 'band' }

const C = (variant: 'pairs' | 'answer' | 'plain'): IndustrySection => ({ code: 'challenges', variant, ...(variant === 'plain' ? { ink: true } : {}) })
const X = (variant: 'ledger' | 'switch'): IndustrySection => ({ code: 'scenarios', variant, ...(variant === 'ledger' ? { ink: true } : {}) })
const L = (variant: 'rows' | 'boxed'): IndustrySection => ({ code: 'compliance', variant })
const V = (variant: 'lists' | 'icons'): IndustrySection => ({ code: 'fit', variant })
const R: IndustrySection = { code: 'work', variant: 'single' }
const Q: IndustrySection = { code: 'faqs', variant: 'split' }
const E: IndustrySection = { code: 'enquire', variant: 'band' }

export const INDUSTRY_SEQUENCES: Record<string, IndustrySection[]> = {
  'finance-banking': [C('pairs'), X('ledger'), L('rows'), V('lists'), Q, E],
  insurance: [C('answer'), L('boxed'), X('ledger'), V('icons'), R, Q, E],
  'legal-professional': [L('rows'), C('plain'), X('switch'), V('lists'), Q, E],
  'leisure-hospitality': [X('switch'), C('pairs'), V('lists'), L('boxed'), Q, E],
  retail: [C('pairs'), X('switch'), V('icons'), L('rows'), Q, E],
  manufacturing: [C('answer'), X('ledger'), V('lists'), R, L('boxed'), Q, E],
  'energy-utilities': [L('boxed'), C('pairs'), X('ledger'), V('icons'), Q, E],
  'public-sector-government': [L('boxed'), C('answer'), X('ledger'), V('lists'), Q, E],
  healthcare: [X('switch'), C('plain'), L('rows'), V('icons'), R, Q, E],
  education: [C('answer'), X('switch'), V('lists'), L('boxed'), R, Q, E],
}

/** For an industry added later: regulated groups put the rules early, the others lead with the challenge. */
export const GROUP_DEFAULTS: Record<string, IndustrySection[]> = {
  'financial-professional': [C('pairs'), X('ledger'), L('rows'), V('lists'), R, Q, E],
  'commerce-industry': [C('answer'), X('switch'), V('icons'), L('boxed'), R, Q, E],
  'public-social': [L('boxed'), C('answer'), X('ledger'), V('lists'), R, Q, E],
}

/**
 * The sequences for a page that shows no rules (the live site while every note is flagged for the client's review).
 * Taking the rules out of the plan alone would leave several sectors opening alike, so those four are re-ordered;
 * every other sector simply loses the rules band.
 */
export const INDUSTRY_SEQUENCES_WITHOUT_RULES: Record<string, IndustrySection[]> = {
  'legal-professional': [X('switch'), C('answer'), V('lists'), Q, E],
  manufacturing: [C('answer'), V('lists'), X('ledger'), R, Q, E],
  'energy-utilities': [V('lists'), X('ledger'), C('answer'), Q, E],
  'public-sector-government': [C('answer'), V('icons'), X('ledger'), Q, E],
}

const FALLBACK: IndustrySection[] = GROUP_DEFAULTS['commerce-industry']

/**
 * The planned sequence for an industry: its own, else its group's default, else the commerce default. With
 * `rules: false` (nothing in the compliance list may be shown) the rules-free version.
 */
export function industrySequence(slug: string, group?: string | null, { rules = true }: { rules?: boolean } = {}): IndustrySection[] {
  if (!rules && INDUSTRY_SEQUENCES_WITHOUT_RULES[slug]) return INDUSTRY_SEQUENCES_WITHOUT_RULES[slug]
  const full = INDUSTRY_SEQUENCES[slug] ?? (group ? GROUP_DEFAULTS[group] : undefined) ?? FALLBACK
  return rules ? full : full.filter((s) => s.code !== 'compliance')
}

/** The sequence reduced to the sections that have something to show. */
export function presentSections(sequence: IndustrySection[], present: ReadonlySet<IndustrySectionCode>): IndustrySection[] {
  return sequence.filter((s) => present.has(s.code))
}
