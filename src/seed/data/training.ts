import path from 'path'

import { displayPath } from '../config'
import { refOne, type SeedDoc } from '../core'
import type { Inputs } from '../inputs'
import { londonToUtc } from '../london'
import { courseKey, teamKey } from './links'

/* Courses and their sessions from sample-records/courses.json. Dates and times are UK wall-clock and are stored as UTC. */

const TOPICS: Record<string, string> = {
  AI: 'ai',
  Azure: 'azure',
  'Power Platform': 'power-platform',
  'Microsoft 365': 'microsoft-365',
}

/**
 * The course slugs on the site (PRD section 5 and proposed-ia.md), set explicitly. The seed key keeps using the
 * slug in courses.json, so existing course docs are updated in place instead of duplicated.
 */
export const COURSE_SLUGS: Record<string, string> = {
  'ai-for-software-and-web-development': 'ai-for-software-web-development',
  'serverless-computing-azure-app-service': 'serverless-azure-app-service',
  'microsoft-power-platform-fundamentals': 'power-platform-fundamentals',
}

type OutlineItem = { segment: string } | { day: number; title: string; topics: string[] }

export function outlineRows(outline: OutlineItem[]): { label: string; items: { text: string }[] }[] {
  return outline.map((entry) =>
    'segment' in entry
      ? { label: entry.segment, items: [] }
      : { label: `Day ${entry.day}: ${entry.title}`, items: entry.topics.map((text) => ({ text })) },
  )
}

export function buildCourses(inputs: Inputs): SeedDoc[] {
  const file = displayPath(path.join(inputs.dir, 'sample-records', 'courses.json'))
  return inputs.courses.map((course) => {
    const live = inputs.taxonomy.courses.find((c) => c.title === course.title)
    if (!live) throw new Error(`Course "${course.title}" has no matching course in taxonomy.json (needed for its summary)`)
    const slug = COURSE_SLUGS[course.slug]
    if (!slug) throw new Error(`No site slug set for course "${course.slug}" in COURSE_SLUGS`)
    return {
      key: courseKey(course.slug),
      data: {
        title: course.title,
        slug,
        topic: TOPICS[course.topic],
        level: course.level.toLowerCase(),
        format: 'live-online',
        durationLabel: course.duration,
        basePrice: Math.round(course.price.amount * 100),
        priceIsSample: true,
        summary: live.description,
        outcomes: course.outcomes.map((text) => ({ text })),
        outline: outlineRows(course.outline),
        isSample: course.isSample,
        provenance: {
          origin: 'sample',
          source: file,
          note: 'The summary is the live site wording from taxonomy.json, kept as a placeholder until it is rewritten.',
        },
      },
      refs: { trainer: refOne('team-members', teamKey(course.trainer)) },
    }
  })
}

export function buildSessions(inputs: Inputs): SeedDoc[] {
  const docs: SeedDoc[] = []
  for (const course of inputs.courses) {
    for (const session of course.sessions) {
      const startsAt = londonToUtc(session.startDate, session.startTime).toISOString()
      const endsAt = londonToUtc(session.endDate, session.endTime).toISOString()
      docs.push({
        key: `session:${course.slug}:${startsAt}`,
        data: {
          startsAt,
          startsAt_tz: session.timezone,
          endsAt,
          endsAt_tz: session.timezone,
          capacity: session.capacity,
          status: 'scheduled',
          isTest: false,
          isSample: session.isSample,
        },
        refs: { course: refOne('courses', courseKey(course.slug)) },
      })
    }
  }
  return docs
}
