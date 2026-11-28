import fs from 'fs'
import path from 'path'
import type { ZodType } from 'zod'

import { auditDir, stockImageDir } from './config'
import { parseCsv } from './csv'
import {
  caseStudiesSchema,
  certificationsSchema,
  coursesSchema,
  creditsSchema,
  factSheetSchema,
  linkMapRowSchema,
  redirectRowSchema,
  reviewsSchema,
  rolesSchema,
  supportTiersSchema,
  taxonomySchema,
  teamSchema,
  testimonialsSchema,
  trainersSchema,
} from './schemas'

export class InputError extends Error {
  constructor(
    public file: string,
    detail: string,
  ) {
    super(`${file}: ${detail}`)
    this.name = 'InputError'
  }
}

function readText(file: string): string {
  try {
    return fs.readFileSync(file, 'utf8')
  } catch {
    throw new InputError(file, 'file not found or unreadable')
  }
}

function parseWith<T>(file: string, schema: ZodType<T>, value: unknown): T {
  const result = schema.safeParse(value)
  if (result.success) return result.data
  const issue = result.error.issues[0]
  const where = issue.path.length ? issue.path.join('.') : '(root)'
  throw new InputError(file, `at ${where}: ${issue.message}`)
}

function readJson<T>(file: string, schema: ZodType<T>): T {
  const text = readText(file)
  let json: unknown
  try {
    json = JSON.parse(text)
  } catch (error) {
    throw new InputError(file, `not valid JSON (${(error as Error).message})`)
  }
  return parseWith(file, schema, json)
}

function readCsv<T>(file: string, schema: ZodType<T>): T[] {
  const rows = parseCsv(readText(file))
  if (rows.length === 0) throw new InputError(file, 'no rows')
  return rows.map((row, index) => {
    const result = schema.safeParse(row)
    if (result.success) return result.data
    const issue = result.error.issues[0]
    throw new InputError(file, `row ${index + 2}, column ${issue.path.join('.') || '(row)'}: ${issue.message}`)
  })
}

export type Inputs = ReturnType<typeof loadInputs>

/** Reads and validates every input file. Throws InputError naming the file and the path inside it. */
export function loadInputs() {
  const dir = auditDir()
  const sample = (name: string) => path.join(dir, 'sample-records', name)
  const files = {
    factSheet: path.join(dir, 'fact-sheet.json'),
    taxonomy: path.join(dir, 'taxonomy.json'),
    redirects: path.join(dir, 'redirects.csv'),
    linkMap: path.join(dir, 'maintenance-link-map.csv'),
    proposedIa: path.join(dir, 'proposed-ia.md'),
    contentModel: path.join(dir, 'content-model.md'),
    credits: path.join(stockImageDir, 'credits.json'),
  }

  const courses = readJson(sample('courses.json'), coursesSchema).courses
  return {
    dir,
    files,
    factSheet: readJson(files.factSheet, factSheetSchema),
    taxonomy: { file: files.taxonomy, ...readJson(files.taxonomy, taxonomySchema) },
    team: readJson(sample('team.json'), teamSchema),
    trainers: readJson(sample('trainers.json'), trainersSchema),
    courses,
    supportTiers: readJson(sample('support-tiers.json'), supportTiersSchema),
    caseStudies: readJson(sample('case-studies.json'), caseStudiesSchema),
    testimonials: readJson(sample('testimonials.json'), testimonialsSchema),
    certifications: readJson(sample('certifications.json'), certificationsSchema),
    roles: readJson(sample('roles.json'), rolesSchema),
    reviews: readJson(sample('reviews.json'), reviewsSchema),
    credits: readJson(files.credits, creditsSchema),
    redirects: readCsv(files.redirects, redirectRowSchema),
    linkMap: readCsv(files.linkMap, linkMapRowSchema),
    proposedIa: readText(files.proposedIa),
    contentModel: readText(files.contentModel),
  }
}
