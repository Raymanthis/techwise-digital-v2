import 'server-only'

import type { Where } from 'payload'

import type { Article, CaseStudy, Course, Session, Testimonial } from '../../payload-types'
import { isBookable } from '../booking/seats'
import { siteMode } from '../site-mode'
import { getCms } from './client'
import { getSwitches } from './globals'
import { publishedOnly, readOptions } from './mode'

/** An upcoming session with its course filled in, the seats left and whether it can be booked right now. */
export type SessionCard = Omit<Session, 'course' | 'seatsLeft'> & {
  course: Course
  seatsLeft: number
  bookable: boolean
}

/**
 * The next sessions: in the future, scheduled, not a test session, earliest first. `bookable` follows the
 * booking rules (full, cut-off, cancelled, sample pricing on the live site, and the booking switch).
 */
export async function getNextSessions(limit: number): Promise<SessionCard[]> {
  const payload = await getCms()
  const switches = await getSwitches()
  const mode = siteMode()
  const now = new Date()
  const { docs } = await payload.find({
    collection: 'sessions',
    where: {
      and: [
        { startsAt: { greater_than: now.toISOString() } },
        { status: { equals: 'scheduled' } },
        { isTest: { not_equals: true } },
      ],
    },
    sort: 'startsAt',
    limit,
    depth: 1,
    ...readOptions(),
  })

  const cards: SessionCard[] = []
  for (const session of docs) {
    if (typeof session.course !== 'object' || session.course === null) continue
    const course = session.course
    const seatsLeft = typeof session.seatsLeft === 'number' ? session.seatsLeft : Math.max(0, session.capacity - (session.seatsTaken ?? 0))
    const bookable =
      switches.bookingOpen !== false &&
      isBookable(
        { ...session, seatsLeft },
        { priceIsSample: course.priceIsSample },
        { siteMode: mode, now, cutoffHours: switches.bookingCutoffHours ?? 24 },
      )
    cards.push({ ...session, course, seatsLeft, bookable })
  }
  return cards
}

/** Case studies, newest first. On the live site, sample ones are hidden by access. */
export async function listCaseStudies(opts: { limit?: number } = {}): Promise<CaseStudy[]> {
  const payload = await getCms()
  const { docs } = await payload.find({
    collection: 'case-studies',
    where: publishedOnly(),
    sort: '-createdAt',
    limit: opts.limit ?? 50,
    pagination: false,
    depth: 1,
    ...readOptions(),
  })
  return docs
}

export async function listTestimonials(opts: { limit?: number } = {}): Promise<Testimonial[]> {
  const payload = await getCms()
  const { docs } = await payload.find({
    collection: 'testimonials',
    where: publishedOnly(),
    sort: '-createdAt',
    limit: opts.limit ?? 50,
    pagination: false,
    depth: 1,
    ...readOptions(),
  })
  return docs
}

/** Articles, newest first, with the topic and image filled in. `topic` is a topic slug. */
export async function listArticles(opts: { limit?: number; topic?: string } = {}): Promise<Article[]> {
  const payload = await getCms()
  const where: Where | undefined = opts.topic ? { 'topic.slug': { equals: opts.topic } } : undefined
  const { docs } = await payload.find({
    collection: 'articles',
    where: publishedOnly(where),
    sort: '-publishedAt',
    limit: opts.limit ?? 50,
    pagination: false,
    depth: 1,
    ...readOptions(),
  })
  return docs
}
