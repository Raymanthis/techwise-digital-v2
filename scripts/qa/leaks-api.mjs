// pnpm qa:leaks:api
// API-level leak test (gate G3). Copies the seeded dev database, starts the site in live mode and checks that
// anonymous API calls never return sample records. Then starts it in staging mode and checks the same records
// ARE returned, which proves the test can see them. Servers and the copy are cleaned up afterwards.
import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import 'dotenv/config'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const auditDir = process.env.CONTENT_AUDIT_DIR
  ? path.resolve(root, process.env.CONTENT_AUDIT_DIR)
  : path.join(root, '_local', 'content-audit')

const COPY_DB = 'techwise_live_check'
const LIVE = { name: 'live', port: 3334, distDir: '.next-live' }
const STAGING = { name: 'staging', port: 3335, distDir: '.next-staging' }

const sourceUri = process.env.DATABASE_URI
if (!sourceUri) {
  console.error('qa:leaks:api: DATABASE_URI is not set')
  process.exit(1)
}
const source = new URL(sourceUri)
const sourceDb = source.pathname.replace(/^\//, '')
if (sourceDb === COPY_DB) {
  console.error(`qa:leaks:api: DATABASE_URI already points at ${COPY_DB}`)
  process.exit(1)
}
const copyUri = (() => {
  const u = new URL(sourceUri)
  u.pathname = `/${COPY_DB}`
  return u.toString()
})()

// ---- canaries ----
const readJson = (...parts) => JSON.parse(fs.readFileSync(path.join(auditDir, ...parts), 'utf8'))
const team = readJson('sample-records', 'team.json')
const testimonials = readJson('sample-records', 'testimonials.json')
const certifications = readJson('sample-records', 'certifications.json')
const roles = readJson('sample-records', 'roles.json')
const caseStudies = readJson('sample-records', 'case-studies.json')
const reviews = readJson('sample-records', 'reviews.json')
const factSheet = readJson('fact-sheet.json')

// Draft article titles come from the seed data (every seeded article is a draft until the client publishes it).
const articleSource = fs.readFileSync(path.join(root, 'src', 'seed', 'data', 'articles.ts'), 'utf8')
const draftTitles = [...articleSource.matchAll(/^\s{4}title: '((?:[^'\\]|\\.)*)',$/gm)].map((m) => m[1].replace(/\\'/g, "'"))
if (draftTitles.length < 3) {
  console.error(`qa:leaks:api: expected at least 3 draft article titles in src/seed/data/articles.ts, found ${draftTitles.length}`)
  process.exit(1)
}
const canaries = [
  ...team.map((m) => ({ kind: 'team member', text: m.name })),
  ...testimonials.map((t) => ({ kind: 'testimonial quote', text: t.quote.slice(0, 30) })),
  ...certifications.map((c) => ({ kind: 'certification', text: c.name })),
  ...roles.map((r) => ({ kind: 'role', text: r.title })),
  ...caseStudies.map((c) => ({ kind: 'case study client', text: c.client })),
  ...draftTitles.map((t) => ({ kind: 'draft article title', text: t })),
]
const reviewCount = reviews[0].count
const companyNumber = factSheet.companyNumber.value

const ENDPOINTS = [
  '/api/team-members?limit=100',
  '/api/testimonials?limit=100',
  '/api/case-studies?limit=100',
  '/api/certifications?limit=100',
  '/api/roles?limit=100',
  '/api/globals/fact-sheet',
  '/api/sessions?depth=2',
  '/api/articles?depth=2',
  '/api/articles?depth=0&draft=true',
]
const FORMS_ENDPOINT = '/api/form-submissions?limit=100'
const GRAPHQL = {
  name: 'POST /api/graphql (TeamMembers, Testimonials)',
  query: '{ TeamMembers(limit: 100) { docs { name role bio } } Testimonials(limit: 100) { docs { quote role } } }',
}

// ---- helpers ----
const sh = (command, options = {}) => {
  const result = spawnSync('sh', ['-c', command], { encoding: 'utf8', ...options })
  return result
}

function copyDatabase() {
  console.log(`Copying ${sourceDb} to ${COPY_DB} ...`)
  sh(`dropdb --if-exists ${COPY_DB}`)
  const created = sh(`createdb ${COPY_DB}`)
  if (created.status !== 0) throw new Error(`createdb failed: ${created.stderr}`)
  const piped = sh(`pg_dump --no-owner --no-privileges "${sourceUri}" | psql -q -v ON_ERROR_STOP=1 "${copyUri}" >/dev/null`)
  if (piped.status !== 0) throw new Error(`pg_dump | psql failed: ${piped.stderr}`)
}

const servers = []

function startServer({ name, port, distDir }) {
  const child = spawn(path.join(root, 'node_modules', '.bin', 'next'), ['dev', '-p', String(port)], {
    cwd: root,
    detached: true, // its own process group, so only this server's own processes are stopped
    stdio: ['ignore', 'pipe', 'pipe'],
    env: {
      ...process.env,
      SITE_MODE: name,
      DATABASE_URI: copyUri,
      PAYLOAD_DB_PUSH: 'off',
      NEXT_DIST_DIR: distDir,
      NEXT_PUBLIC_SERVER_URL: `http://localhost:${port}`,
      NEXT_TELEMETRY_DISABLED: '1',
      NODE_OPTIONS: '--no-deprecation',
    },
  })
  let log = ''
  child.stdout.on('data', (d) => (log += d))
  child.stderr.on('data', (d) => (log += d))
  servers.push({ child, name, port })
  console.log(`Started ${name} server on port ${port}, PID ${child.pid}`)
  return { child, getLog: () => log }
}

async function stopServer(child) {
  if (child.exitCode !== null || child.pid === undefined) return
  const alive = () => {
    try {
      process.kill(-child.pid, 0)
      return true
    } catch {
      return false
    }
  }
  try {
    process.kill(-child.pid, 'SIGTERM')
  } catch {
    return
  }
  for (let i = 0; i < 30 && alive(); i++) await new Promise((r) => setTimeout(r, 500))
  if (alive()) {
    try {
      process.kill(-child.pid, 'SIGKILL')
    } catch {
      /* already gone */
    }
  }
  console.log(`Stopped server PID ${child.pid}`)
}

async function waitReady(port, getLog, child) {
  const url = `http://localhost:${port}/api/globals/switches`
  const deadline = Date.now() + 5 * 60 * 1000
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error(`server on ${port} exited early:\n${getLog().slice(-2000)}`)
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(120000) })
      if (res.status === 200) return
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 2000))
  }
  throw new Error(`server on ${port} was not ready in time:\n${getLog().slice(-2000)}`)
}

async function collect(port) {
  const base = `http://localhost:${port}`
  const out = []
  for (const endpoint of ENDPOINTS) {
    const res = await fetch(base + endpoint, { signal: AbortSignal.timeout(180000) })
    out.push({ label: `GET ${endpoint}`, endpoint, status: res.status, body: await res.text() })
  }
  const res = await fetch(`${base}/api/graphql`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ query: GRAPHQL.query }),
    signal: AbortSignal.timeout(180000),
  })
  out.push({ label: GRAPHQL.name, endpoint: '/api/graphql', status: res.status, body: await res.text() })
  // Form submissions hold visitors' details: an anonymous read must be refused, in both modes.
  const forms = await fetch(`${base}${FORMS_ENDPOINT}`, { signal: AbortSignal.timeout(180000) })
  out.push({ label: `GET ${FORMS_ENDPOINT} (must be refused)`, endpoint: FORMS_ENDPOINT, status: forms.status, body: await forms.text() })
  return out
}

/** Every response must be a real answer, otherwise "nothing leaked" would only mean "nothing came back". */
function healthProblems(responses) {
  const problems = []
  for (const r of responses) {
    if (r.endpoint === FORMS_ENDPOINT) {
      if (r.status !== 401 && r.status !== 403) problems.push(`${r.label} answered ${r.status}, expected 401 or 403`)
      if (/"docs"\s*:\s*\[\s*\{/.test(r.body)) problems.push(`${r.label} returned records`)
      continue
    }
    if (r.status !== 200) problems.push(`${r.label} answered ${r.status}`)
    if (r.endpoint === '/api/graphql') {
      try {
        const json = JSON.parse(r.body)
        if (json.errors?.length) problems.push(`${r.label} returned errors: ${JSON.stringify(json.errors).slice(0, 300)}`)
        else if (!json.data?.TeamMembers || !json.data?.Testimonials) problems.push(`${r.label} did not return both collections`)
      } catch {
        problems.push(`${r.label} did not return JSON`)
      }
    }
  }
  return problems
}

function findLeaks(responses) {
  const hits = []
  for (const r of responses) {
    for (const c of canaries) if (r.body.includes(c.text)) hits.push({ where: r.label, kind: c.kind, text: c.text })
    if (r.endpoint === '/api/globals/fact-sheet') {
      try {
        const reviewsFact = JSON.parse(r.body).reviews
        if (reviewsFact?.value && Object.keys(reviewsFact.value).length > 0) {
          hits.push({ where: r.label, kind: 'review rating', text: `reviews.value ${JSON.stringify(reviewsFact.value)}` })
        }
      } catch {
        /* reported by healthProblems if the status was not 200 */
      }
      if (new RegExp(`"count"\\s*:\\s*${reviewCount}\\b`).test(r.body)) {
        hits.push({ where: r.label, kind: 'review count', text: String(reviewCount) })
      }
    }
  }
  return hits
}

function presence(responses) {
  const missing = []
  const text = (endpoint) => responses.find((r) => r.endpoint === endpoint)?.body ?? ''
  const expect = (kind, list, endpoint) => {
    for (const item of list) if (!text(endpoint).includes(item)) missing.push(`${kind} "${item}" not found in ${endpoint}`)
  }
  expect('team member', team.map((m) => m.name), '/api/team-members?limit=100')
  expect('testimonial quote', testimonials.map((t) => t.quote.slice(0, 30)), '/api/testimonials?limit=100')
  expect('certification', certifications.map((c) => c.name), '/api/certifications?limit=100')
  expect('role', roles.map((r) => r.title), '/api/roles?limit=100')
  expect('case study client', caseStudies.map((c) => c.client), '/api/case-studies?limit=100')
  expect('draft article title', draftTitles, '/api/articles?depth=2')
  expect('draft article title', draftTitles, '/api/articles?depth=0&draft=true')
  try {
    const fact = JSON.parse(text('/api/globals/fact-sheet'))
    if (fact.reviews?.value?.count !== reviewCount) missing.push(`review count ${reviewCount} not found in /api/globals/fact-sheet`)
  } catch {
    missing.push('fact sheet was not JSON')
  }
  return missing
}

function cleanup(backups) {
  sh(`dropdb --if-exists ${COPY_DB}`)
  for (const [file, content] of backups) fs.writeFileSync(file, content)
  for (const dir of [LIVE.distDir, STAGING.distDir]) fs.rmSync(path.join(root, dir), { recursive: true, force: true })
}

async function main() {
  // The extra Next servers rewrite these two files; put them back afterwards.
  const backups = ['next-env.d.ts', 'tsconfig.json']
    .map((f) => path.join(root, f))
    .filter((f) => fs.existsSync(f))
    .map((f) => [f, fs.readFileSync(f, 'utf8')])
  let failed = false
  try {
    copyDatabase()

    // 1. Live mode: no canary may appear.
    const live = startServer(LIVE)
    await waitReady(LIVE.port, live.getLog, live.child)
    const liveResponses = await collect(LIVE.port)
    await stopServer(live.child)

    console.log('\nLive mode (SITE_MODE=live), anonymous requests:')
    for (const r of liveResponses) console.log(`  ${String(r.status).padEnd(4)} ${r.label}  (${r.body.length} bytes)`)
    const liveProblems = healthProblems(liveResponses)
    const leaks = findLeaks(liveResponses)
    for (const p of liveProblems) console.log(`  PROBLEM: ${p}`)
    for (const h of leaks) console.log(`  LEAK: ${h.kind} "${h.text}" appears in ${h.where}`)
    if (liveProblems.length || leaks.length) failed = true
    else console.log(`  OK: none of ${canaries.length} canary strings, the review count or the review rating appear.`)

    const factBody = liveResponses.find((r) => r.endpoint === '/api/globals/fact-sheet')?.body ?? ''
    if (factBody.includes(companyNumber)) {
      console.log(`  MUST BE REAL BEFORE LAUNCH: the sample company number ${companyNumber} is visible in /api/globals/fact-sheet (a "must be real" fact, so this is expected until the client supplies it).`)
    }

    // 2. Staging mode: every canary must be visible, otherwise the live result proves nothing.
    const staging = startServer(STAGING)
    await waitReady(STAGING.port, staging.getLog, staging.child)
    const stagingResponses = await collect(STAGING.port)
    await stopServer(staging.child)

    console.log('\nStaging mode (SITE_MODE=staging), anonymous requests:')
    for (const r of stagingResponses) console.log(`  ${String(r.status).padEnd(4)} ${r.label}  (${r.body.length} bytes)`)
    const stagingProblems = healthProblems(stagingResponses)
    const missing = presence(stagingResponses)
    for (const p of stagingProblems) console.log(`  PROBLEM: ${p}`)
    for (const m of missing) console.log(`  NOT VISIBLE IN STAGING: ${m}`)
    if (stagingProblems.length || missing.length) failed = true
    else console.log('  OK: every canary is visible, so the live-mode result is meaningful.')
  } catch (error) {
    failed = true
    console.error(`\nqa:leaks:api error: ${error instanceof Error ? error.message : error}`)
  } finally {
    for (const s of servers) await stopServer(s.child)
    cleanup(backups)
  }

  console.log(failed ? '\nqa:leaks:api FAILED' : '\nqa:leaks:api PASSED')
  process.exit(failed ? 1 : 0)
}

process.on('SIGINT', () => process.exit(130))
main()
