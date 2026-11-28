/**
 * Boots the CMS data layer against the CMS test database (never the dev database `techwise`).
 * Seed it once with:  DATABASE_URI=postgres://bigtank@localhost:5432/techwise_cms_test pnpm migrate
 *                     DATABASE_URI=postgres://bigtank@localhost:5432/techwise_cms_test pnpm seed
 * (or `pnpm seed:cmstest`). Import this file before anything that reads process.env.DATABASE_URI.
 */
import { createRequire } from 'node:module'

process.env.DATABASE_URI = 'postgres://bigtank@localhost:5432/techwise_cms_test'
process.env.PAYLOAD_DB_PUSH = 'off'
process.env.SITE_MODE = 'staging'
process.env.PAYLOAD_SECRET ||= 'cms-test-secret'

// `server-only` throws unless it is resolved by a React server build, which a plain Node test run is not.
// Mark it as already loaded so the data layer can be imported here.
{
  const require = createRequire(import.meta.url)
  const file = require.resolve('server-only')
  require.cache[file] = { id: file, filename: file, loaded: true, exports: {}, children: [], paths: [] } as unknown as NodeJS.Module
}

export type Mode = 'staging' | 'live'

/** Runs `fn` with SITE_MODE set, then puts it back. */
export async function inMode<T>(mode: Mode, fn: () => Promise<T>): Promise<T> {
  const before = process.env.SITE_MODE
  process.env.SITE_MODE = mode
  try {
    return await fn()
  } finally {
    process.env.SITE_MODE = before
  }
}

export const loadCms = () => import('../../src/lib/cms')
export const loadClient = () => import('../../src/lib/cms/client')

/** Closes Payload at the end of a test file. Payload leaves a handle open after destroy(), so the run is ended if it has not exited on its own. */
export async function closeCms(): Promise<void> {
  const { getCms } = await loadClient()
  const payload = await getCms()
  await Promise.race([payload.destroy(), new Promise((resolve) => setTimeout(resolve, 3000).unref())])
  setTimeout(() => process.exit(process.exitCode ?? 0), 1500).unref()
}
