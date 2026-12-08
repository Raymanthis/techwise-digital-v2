import { COMPANY_LAYOUTS } from './company'
import { TRAINING_LAYOUTS } from './training'
import { UTILITY_LAYOUTS } from './utility'

/** Block layouts for Pages docs other than Home and the three catalogue hubs, keyed by slug. Each lane owns one file. */
export const PAGE_LAYOUTS: Record<string, () => Record<string, unknown>[]> = {
  ...COMPANY_LAYOUTS,
  ...TRAINING_LAYOUTS,
  ...UTILITY_LAYOUTS,
}
