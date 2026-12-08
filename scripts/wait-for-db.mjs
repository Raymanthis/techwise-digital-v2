// Wake a sleeping Railway Postgres before `next build` reads it.
//
// Railway sleeps an idle database. The first connection wakes it but is reset for a few seconds, and a build that
// prerenders pages from Payload then fails ("cannot connect to Postgres … ECONNRESET"). This polls with a real
// query (a TCP connect alone succeeds against Railway's public proxy while the database is still asleep) until it
// answers, or gives up after DB_WAIT_SECONDS (default 90). With no database URL set it does nothing.
// Usage (Dockerfile, in the same RUN as the build): node scripts/wait-for-db.mjs && pnpm run build
import { createRequire } from 'node:module'

const url = process.env.DATABASE_URL || process.env.DATABASE_URI
if (!url) {
  console.log('wait-for-db: no DATABASE_URL or DATABASE_URI, skipping')
  process.exit(0)
}

// pg is a dependency of @payloadcms/db-postgres, not of the app, so resolve it from there (pnpm doesn't hoist it).
const require = createRequire(import.meta.url)
const { Client } = createRequire(require.resolve('@payloadcms/db-postgres'))('pg')

const deadline = Date.now() + Number(process.env.DB_WAIT_SECONDS || 90) * 1000
for (let attempt = 1; ; attempt++) {
  const client = new Client({ connectionString: url, connectionTimeoutMillis: 5000 })
  try {
    await client.connect()
    await client.query('select 1')
    await client.end()
    console.log(`wait-for-db: database ready (attempt ${attempt})`)
    break
  } catch (err) {
    await client.end().catch(() => {})
    const reason = err?.code || err?.message || String(err)
    if (Date.now() >= deadline) {
      console.error(`wait-for-db: database not reachable, giving up (${reason})`)
      process.exit(1)
    }
    console.log(`wait-for-db: database not ready yet (${reason}), retrying in 3 s`)
    await new Promise((resolve) => setTimeout(resolve, 3000))
  }
}
