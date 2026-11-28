import assert from 'node:assert/strict'
import { after, before, describe, it } from 'node:test'

process.env.DATABASE_URI = 'postgres://bigtank@localhost:5432/techwise_company_test'
process.env.PAYLOAD_DB_PUSH = 'on'
process.env.PAYLOAD_SECRET = process.env.PAYLOAD_SECRET || 'test-secret-for-company-lane'
process.env.NODE_OPTIONS = '--no-deprecation'

type PayloadInstance = Awaited<ReturnType<typeof import('payload').getPayload>>
let payload: PayloadInstance
let editor: Record<string, unknown>
let trainingManager: Record<string, unknown>

const setMode = (mode: 'live' | 'staging') => {
  process.env.SITE_MODE = mode
}

before(async () => {
  setMode('staging')
  const { getPayload } = await import('payload')
  const { default: config } = await import('../../src/payload.config')
  payload = await getPayload({ config })

  // Start from a clean slate in the test DB only.
  for (const slug of ['form-submissions', 'team-members'] as const) {
    await payload.delete({ collection: slug, where: { id: { exists: true } }, overrideAccess: true })
  }
  await payload.delete({ collection: 'users', where: { id: { exists: true } }, overrideAccess: true })

  const make = async (email: string, roles: ('admin' | 'editor' | 'training-manager')[]) =>
    (await payload.create({
      collection: 'users',
      data: { email, password: 'Passw0rd!test', roles },
      overrideAccess: true,
    })) as unknown as Record<string, unknown>
  await make('admin@test.local', ['admin'])
  editor = await make('editor@test.local', ['editor'])
  trainingManager = await make('tm@test.local', ['training-manager'])

  await payload.create({
    collection: 'team-members',
    data: { name: 'Sample Sam', role: 'Consultant', isSample: true, _status: 'published' } as never,
    overrideAccess: true,
  })
  await payload.create({
    collection: 'team-members',
    data: { name: 'Real Rita', role: 'Consultant', isSample: false, _status: 'published' } as never,
    overrideAccess: true,
  })
  await payload.updateGlobal({
    slug: 'fact-sheet',
    data: {
      reviews: { value: { source: 'Google', rating: 4.8, count: 10 }, isSample: true },
      phoneMain: { value: '0161 000 0000', isSample: true },
    },
    overrideAccess: true,
  })
  for (const type of ['waitlist', 'enquiry'] as const) {
    await payload.create({
      collection: 'form-submissions',
      data: { type, email: `${type}@example.com` } as never,
      overrideAccess: true,
    })
  }
})

after(async () => {
  // Payload keeps timers alive after the pool closes; let the runner report, then exit with its code.
  setTimeout(() => process.exit(process.exitCode ?? 0), 1500)
})

describe('team-members visibility', () => {
  it('live: anonymous sees only real records', async () => {
    setMode('live')
    const res = await payload.find({ collection: 'team-members', overrideAccess: false })
    assert.deepEqual(res.docs.map((d) => d.name), ['Real Rita'])
  })
  it('staging: anonymous sees all', async () => {
    setMode('staging')
    const res = await payload.find({ collection: 'team-members', overrideAccess: false })
    assert.equal(res.totalDocs, 2)
  })
  it('live: editor sees all', async () => {
    setMode('live')
    const res = await payload.find({
      collection: 'team-members',
      overrideAccess: false,
      user: editor as never,
    })
    assert.equal(res.totalDocs, 2)
  })
})

describe('fact-sheet field-level visibility', () => {
  it('live: anonymous misses a sample reviews fact but keeps phoneMain', async () => {
    setMode('live')
    const sheet = (await payload.findGlobal({ slug: 'fact-sheet', overrideAccess: false })) as unknown as Record<string, unknown>
    assert.equal(sheet.reviews, undefined)
    assert.ok(sheet.phoneMain)
  })
  it('staging: anonymous keeps both', async () => {
    setMode('staging')
    const sheet = (await payload.findGlobal({ slug: 'fact-sheet', overrideAccess: false })) as unknown as Record<string, unknown>
    assert.ok(sheet.reviews)
    assert.ok(sheet.phoneMain)
  })
})

describe('private-files', () => {
  it('anonymous read is forbidden', async () => {
    setMode('live')
    await assert.rejects(() => payload.find({ collection: 'private-files', overrideAccess: false, user: null }))
  })
})

describe('form-submissions', () => {
  it('training-manager reads waitlist, not enquiry', async () => {
    const res = await payload.find({
      collection: 'form-submissions',
      overrideAccess: false,
      user: trainingManager as never,
    })
    assert.deepEqual(res.docs.map((d) => d.type), ['waitlist'])
  })
})
