import 'server-only'

import { cache } from 'react'

import type { Course, Page, Session, TeamMember } from '../../payload-types'
import { getCms } from '../cms/client'
import { getSwitches } from '../cms/globals'
import { publishedOnly, readOptions } from '../cms/mode'
import { siteMode } from '../site-mode'
import { isBookable } from './seats'

/** A session as the training pages show it: seats left, whether it can be booked now, and whether it is full. */
export type SessionRow = Omit<Session, 'course' | 'seatsLeft'> & {
  course: Course
  seatsLeft: number
  full: boolean
  bookable: boolean
  pence: number
}

/** Every course, A to Z. Drafts show on staging only; sample courses are hidden by access on the live site. */
export const listCourses = cache(async (): Promise<Course[]> => {
  const payload = await getCms()
  const { docs } = await payload.find({ collection: 'courses', where: publishedOnly(), sort: 'title', depth: 1, pagination: false, ...readOptions() })
  return docs
})

/** One course with its trainer, FAQs and related courses filled in. Null for an unknown or hidden slug. */
export const getCourseBySlug = cache(async (slug: string): Promise<Course | null> => {
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) return null
  const payload = await getCms()
  const { docs } = await payload.find({ collection: 'courses', where: publishedOnly({ slug: { equals: slug } }), limit: 1, depth: 2, ...readOptions() })
  return docs[0] ?? null
})

async function toRows(docs: Session[]): Promise<SessionRow[]> {
  const switches = await getSwitches()
  const now = new Date()
  const rows: SessionRow[] = []
  for (const session of docs) {
    if (typeof session.course !== 'object' || session.course === null) continue
    const course = session.course
    const seatsLeft = typeof session.seatsLeft === 'number' ? session.seatsLeft : Math.max(0, session.capacity - (session.seatsTaken ?? 0))
    const bookable =
      switches.bookingOpen !== false &&
      isBookable({ ...session, seatsLeft }, { priceIsSample: course.priceIsSample }, { siteMode: siteMode(), now, cutoffHours: switches.bookingCutoffHours ?? 24 })
    rows.push({ ...session, course, seatsLeft, full: seatsLeft <= 0, bookable, pence: session.priceOverride ?? course.basePrice })
  }
  return rows
}

/** Upcoming sessions (past ones hide themselves), earliest first; optionally for one course. Test sessions never show. */
export const listUpcomingSessions = cache(async (courseId?: number): Promise<SessionRow[]> => {
  const payload = await getCms()
  const { docs } = await payload.find({
    collection: 'sessions',
    where: {
      and: [
        { startsAt: { greater_than: new Date().toISOString() } },
        { status: { equals: 'scheduled' } },
        { isTest: { not_equals: true } },
        ...(courseId ? [{ course: { equals: courseId } }] : []),
      ],
    },
    sort: 'startsAt',
    depth: 1,
    pagination: false,
    ...readOptions(),
  })
  return toRows(docs)
})

/** One session by id, as a row. Null when unknown, past, cancelled or a hidden test session. */
export async function getSessionRow(id: string | number | null | undefined): Promise<SessionRow | null> {
  const n = Number(id)
  if (!Number.isInteger(n) || n <= 0) return null
  const payload = await getCms()
  const { docs } = await payload.find({
    collection: 'sessions',
    where: { and: [{ id: { equals: n } }, { status: { equals: 'scheduled' } }, { isTest: { not_equals: true } }, { startsAt: { greater_than: new Date().toISOString() } }] },
    limit: 1,
    depth: 1,
    ...readOptions(),
  })
  return (await toRows(docs))[0] ?? null
}

export const trainerOf = (course: Course): TeamMember | null => (typeof course.trainer === 'object' && course.trainer ? course.trainer : null)

/**
 * The training words: Site copy has no course-page or booking group yet, so the words live in the Booking page
 * (Pages → Training → Booking) as Facts grid blocks named "Words: …", one item per word: the item's title is the
 * key, its line the text the site shows. Editors change the line; the title must stay as it is.
 */
export type Words = Record<string, string | undefined>

export const trainingWords = cache(async (): Promise<{ course: Words; booking: Words; directory: Words }> => {
  const payload = await getCms()
  const { docs } = await payload.find({ collection: 'pages', where: publishedOnly({ path: { equals: '/training/booking' } }), limit: 1, depth: 0, ...readOptions() })
  const layout = (docs[0] as Page | undefined)?.layout ?? []
  const pick = (name: string): Words => {
    const out: Words = {}
    for (const block of layout) {
      if (block.blockType !== 'factsGrid' || block.blockName !== name) continue
      for (const item of block.items ?? []) if (item.title && item.line?.trim()) out[item.title] = item.line
    }
    return out
  }
  return { course: pick('Words: course page'), booking: pick('Words: booking form'), directory: pick('Words: course directory') }
})
