import type { Inputs } from '../inputs'

/** The three live process steps and six support add-ons, titles word for word. Body fields stay empty for Phase 3. */
export function buildHowWeWork(inputs: Inputs): Record<string, unknown> {
  return {
    steps: inputs.taxonomy.processSteps.map((step) => ({ title: step.title })),
    addOns: inputs.taxonomy.supportAddOns.items.map((title) => ({ title })),
  }
}
