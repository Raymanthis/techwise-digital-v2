import type { Inputs } from '../inputs'

const lines = (value: string): { line: string }[] => value.split(',').map((line) => ({ line: line.trim() })).filter((l) => l.line)

/**
 * The fact sheet global. Every fact keeps the sample flag the audit gave it. Social profiles are left empty:
 * the audit has handles but no confirmed addresses, and a profile needs an address (never link a stranger).
 */
export function buildFactSheet(inputs: Inputs): Record<string, unknown> {
  const f = inputs.factSheet
  return {
    registeredName: { value: f.registeredName.value, isSample: f.registeredName.isSample },
    companyNumber: { value: f.companyNumber.value, isSample: f.companyNumber.isSample },
    registeredOffice: { value: lines(f.registeredOffice.value), isSample: f.registeredOffice.isSample },
    phoneMain: { value: f.mainPhone.value, isSample: f.mainPhone.isSample },
    phoneTraining: { value: f.trainingPhone.value, isSample: f.trainingPhone.isSample },
    emailEnquiries: { value: f.emails.enquiries.value, isSample: f.emails.enquiries.isSample },
    emailTraining: { value: f.emails.training.value, isSample: f.emails.training.isSample },
    emailCareers: { value: f.emails.careers.value, isSample: f.emails.careers.isSample },
    emailPrivacy: { value: f.emails.privacy.value, isSample: f.emails.privacy.isSample },
    legalLine: { value: f.legalLine.value, isSample: f.legalLine.isSample },
    partnerStatus: { value: f.partnerStatus.value, isSample: f.partnerStatus.isSample },
    partnerDesignations: {
      value: f.partnerStatus.designations.map((d) => ({ title: d.value, issuer: 'Microsoft' })),
      isSample: f.partnerStatus.designations.every((d) => d.isSample),
    },
    reviews: {
      value: {
        source: f.reviews.value.source,
        rating: f.reviews.value.rating,
        count: f.reviews.value.count,
        asOf: new Date(`${f.reviews.value.asOf}T00:00:00.000Z`).toISOString(),
      },
      isSample: f.reviews.isSample,
    },
    socials: { value: [], isSample: true },
    teamSizeRange: { value: f.teamSizeRange.value, isSample: f.teamSizeRange.isSample },
    officeHours: { value: f.officeHours.value, isSample: f.officeHours.isSample },
    milestones: { value: [], isSample: true },
    geo: { value: { lat: f.geo.value.lat, lng: f.geo.value.lng }, isSample: f.geo.isSample },
    tradingAddress: { value: lines(f.tradingAddress.value), isSample: f.tradingAddress.isSample },
    foundedYear: f.founded.value,
    tagline: f.tagline.value,
    workingLine: f.workingLine.value,
  }
}
