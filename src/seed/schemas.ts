import { z } from 'zod'

/**
 * Zod schemas for every Phase 1 input file the seeder reads. They describe only what the seeder relies on,
 * so extra keys in the files are allowed.
 */

const fact = z.object({ value: z.string(), isSample: z.boolean() })

export const factSheetSchema = z.object({
  registeredName: fact,
  tradingName: fact,
  companyNumber: fact,
  registeredOffice: fact,
  tradingAddress: fact,
  geo: z.object({
    value: z.object({ lat: z.number(), lng: z.number(), label: z.string().optional() }),
    isSample: z.boolean(),
  }),
  mainPhone: fact,
  trainingPhone: fact,
  emails: z.object({ enquiries: fact, training: fact, careers: fact, privacy: fact }),
  officeHours: fact,
  founded: z.object({ value: z.number().int(), isSample: z.boolean() }),
  teamSizeRange: fact,
  partnerStatus: fact.extend({ designations: z.array(fact) }),
  reviews: z.object({
    value: z.object({ source: z.string(), rating: z.number(), count: z.number().int(), asOf: z.string() }),
    isSample: z.boolean(),
  }),
  social: z.record(
    z.string(),
    z.object({ proposedHandle: z.string(), href: z.string().nullable(), isSample: z.boolean() }),
  ),
  legalLine: fact,
  tagline: fact,
  workingLine: fact,
})
export type FactSheetInput = z.infer<typeof factSheetSchema>

export const teamSchema = z.array(
  z.object({
    name: z.string().min(1),
    role: z.string().min(1),
    bio: z.string().max(400),
    expertise: z.array(z.string()),
    photo: z.string().nullable(),
    linkedin: z.string().nullable(),
    order: z.number().int(),
    isSample: z.boolean(),
  }),
)
export type TeamInput = z.infer<typeof teamSchema>

export const trainersSchema = z.array(
  z.object({ name: z.string(), bio: z.string(), courses: z.array(z.string()), isSample: z.boolean() }),
)
export type TrainersInput = z.infer<typeof trainersSchema>

const sessionSchema = z.object({
  id: z.string(),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
  timezone: z.literal('Europe/London'),
  capacity: z.number().int().min(1),
  seatsBooked: z.number().int().min(0),
  status: z.string(),
  isSample: z.boolean(),
})

export const coursesSchema = z.object({
  courses: z
    .array(
      z.object({
        slug: z.string().min(1),
        title: z.string().min(1),
        level: z.enum(['Beginner', 'Intermediate', 'Advanced']),
        duration: z.string(),
        trainer: z.string(),
        topic: z.enum(['AI', 'Azure', 'Power Platform', 'Microsoft 365']),
        price: z.object({ amount: z.number().min(0), currency: z.literal('GBP') }),
        outcomes: z.array(z.string()),
        outline: z.array(
          z.union([
            z.object({ segment: z.string() }),
            z.object({ day: z.number().int(), title: z.string(), topics: z.array(z.string()) }),
          ]),
        ),
        sessions: z.array(sessionSchema).min(1),
        isSample: z.boolean(),
      }),
    )
    .min(1),
})
export type CoursesInput = z.infer<typeof coursesSchema>

export const supportTiersSchema = z.array(
  z.object({
    name: z.string(),
    hoursOfCover: z.string(),
    responseTargets: z.object({ P1: z.string(), P2: z.string(), P3: z.string() }),
    accountManagement: z.boolean(),
    quarterlyReview: z.boolean(),
    proactiveMonitoring: z.boolean(),
    securityAudit: z.boolean(),
    priceLabel: z.string(),
    priceNote: z.string(),
    isSample: z.boolean(),
  }),
)
export type SupportTiersInput = z.infer<typeof supportTiersSchema>

export const caseStudiesSchema = z.array(
  z.object({
    slug: z.string(),
    client: z.string(),
    sector: z.string(),
    challenge: z.string(),
    approach: z.string(),
    solution: z.string(),
    results: z.array(z.string()).min(1),
    platforms: z.array(z.string()),
    services: z.array(z.string()),
    quote: z.object({ text: z.string(), attribution: z.string() }),
    duration: z.string(),
    isSample: z.boolean(),
  }),
)
export type CaseStudiesInput = z.infer<typeof caseStudiesSchema>

export const testimonialsSchema = z.array(
  z.object({
    quote: z.string().max(300),
    role: z.string(),
    company: z.string(),
    sector: z.string(),
    relatedService: z.string(),
    isSample: z.boolean(),
  }),
)
export type TestimonialsInput = z.infer<typeof testimonialsSchema>

export const certificationsSchema = z.array(
  z.object({
    type: z.enum(['partnerDesignation', 'staffCertification']),
    name: z.string(),
    code: z.string().optional(),
    programme: z.string().optional(),
    staffCount: z.number().int().optional(),
    source: z.string(),
    isSample: z.boolean(),
  }),
)
export type CertificationsInput = z.infer<typeof certificationsSchema>

export const rolesSchema = z.array(
  z.object({
    slug: z.string(),
    title: z.string(),
    summary: z.string(),
    responsibilities: z.array(z.string()),
    requirements: z.array(z.string()),
    salaryRange: z.object({
      from: z.number(),
      to: z.number(),
      currency: z.literal('GBP'),
      period: z.string(),
    }),
    location: z.string(),
    employmentType: z.string(),
    isSample: z.boolean(),
  }),
)
export type RolesInput = z.infer<typeof rolesSchema>

export const reviewsSchema = z.array(
  z.object({ source: z.string(), rating: z.number(), count: z.number().int(), asOf: z.string(), isSample: z.boolean() }),
)

export const taxonomySchema = z.object({
  serviceGroups: z.object({
    groups: z.array(z.object({ title: z.string(), items: z.array(z.string()) })),
  }),
  whoWeWorkWith: z.object({
    groups: z.array(z.object({ title: z.string(), items: z.array(z.string()) })),
  }),
  technologies: z.object({ items: z.array(z.string()).min(1) }),
  processSteps: z.array(z.object({ number: z.string(), title: z.string() })).length(3),
  supportAddOns: z.object({ items: z.array(z.string()).length(6) }),
  courses: z.array(z.object({ id: z.string(), title: z.string(), description: z.string() })),
  trainingPerks: z.array(z.string()),
})
export type TaxonomyInput = z.infer<typeof taxonomySchema>

export const creditsSchema = z.array(
  z.object({
    slot: z.string(),
    file: z.string(),
    source: z.string(),
    pageUrl: z.string().url(),
    author: z.string(),
    licence: z.string(),
    alt: z.string().min(10),
  }),
)
export type CreditsInput = z.infer<typeof creditsSchema>

export const redirectRowSchema = z.object({
  from: z.string().startsWith('/'),
  to: z.string().startsWith('/'),
  status: z.coerce.number().int(),
})

export const linkMapRowSchema = z
  .object({
    link_text: z.string().min(1),
    old_href: z.string(),
    suggested_new_url: z.string(),
    status: z.string(),
  })
  .refine((row) => row.status !== '301' || row.suggested_new_url.startsWith('/'), {
    path: ['suggested_new_url'],
    message: 'a 301 row must point at a path that starts with "/"',
  })
