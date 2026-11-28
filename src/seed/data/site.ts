import type { Inputs } from '../inputs'

/** Site switches, at the schema's defaults but written down so a fresh database has a saved row. Form routing is left for the client. */
export function buildSwitches(): Record<string, unknown> {
  return {
    firstLoadScreen: true,
    assistant: false,
    bookingOpen: true,
    bookingCutoffHours: 24,
    showSalaryDefault: false,
    forms: { newsletterMode: 'store' },
  }
}

/** SEO defaults. The default description is Phase 3 copy, so it stays empty. */
export function buildSeoDefaults(inputs: Inputs): Record<string, unknown> {
  return {
    siteName: inputs.factSheet.tradingName.value,
    titleTemplate: `%s | ${inputs.factSheet.tradingName.value}`,
    shareCard: { headline: inputs.factSheet.tagline.value },
  }
}
