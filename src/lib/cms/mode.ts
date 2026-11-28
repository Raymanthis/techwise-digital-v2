import 'server-only'

import type { Where } from 'payload'

import { siteMode } from '../site-mode'

export type ReadOptions = { draft: boolean; overrideAccess: boolean }

/**
 * How the front end reads from Payload.
 * - staging: everything is visible, drafts included, so the whole site can be reviewed.
 * - live: published content only, and Payload's access rules hide sample records.
 * Read per call, so a change of SITE_MODE in a test or a restart takes effect straight away.
 */
export function readOptions(): ReadOptions {
  return siteMode() === 'staging' ? { draft: true, overrideAccess: true } : { draft: false, overrideAccess: false }
}

/**
 * Adds "published only" to a query on a collection that has drafts. Payload's own access rule for public
 * reads lets drafts through, so the live site asks for published documents explicitly. Staging reads drafts.
 */
export function publishedOnly(where?: Where): Where | undefined {
  if (siteMode() === 'staging') return where
  const published: Where = { _status: { equals: 'published' } }
  return where ? { and: [where, published] } : published
}
