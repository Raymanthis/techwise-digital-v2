import assert from 'node:assert/strict'
import { after, before, describe, it } from 'node:test'

import { getTestPayload, unique, validService } from './helpers'

import type { Payload } from 'payload'
import type { User } from '../../src/payload-types'

let payload: Payload
let editor: User
let nobody: undefined
const cleanup: Array<{ collection: 'services' | 'problems' | 'articles' | 'topics' | 'pages' | 'users'; id: number | string }> = []

const track = <T extends { id: number | string }>(collection: (typeof cleanup)[number]['collection'], doc: T): T => {
  cleanup.push({ collection, id: doc.id })
  return doc
}

before(async () => {
  payload = await getTestPayload()
  editor = track(
    'users',
    (await payload.create({
      collection: 'users',
      data: { email: `${Date.now()}-editor@example.test`, password: 'Passw0rd!x', roles: ['editor'] },
      overrideAccess: true,
    })) as User,
  )
})

after(async () => {
  for (const { collection, id } of cleanup.reverse()) {
    await payload.delete({ collection, id, overrideAccess: true }).catch(() => undefined)
  }
  process.exit(0)
})

describe('services', () => {
  it('an editor can create a service', async () => {
    const doc = track(
      'services',
      await payload.create({
        collection: 'services',
        data: validService(unique('Editor service')),
        user: editor,
        overrideAccess: false,
      }),
    )
    assert.ok(doc.id)
  })

  it('an anonymous visitor cannot create a service', async () => {
    await assert.rejects(
      payload.create({
        collection: 'services',
        data: validService(unique('Anon service')),
        user: nobody,
        overrideAccess: false,
      }),
      /not allowed|forbidden/i,
    )
  })

  it('generates a slug from the title', async () => {
    const doc = track(
      'services',
      await payload.create({
        collection: 'services',
        data: validService('Software Development & Integrations'),
        overrideAccess: true,
      }),
    )
    assert.equal(doc.slug, 'software-development-integrations')
  })
})

const isExactlyOneError = (err: unknown): boolean => {
  const errors = (err as { data?: { errors?: Array<{ path: string; message: string }> } }).data?.errors ?? []
  return (
    errors.length === 2 &&
    errors.every((e) => /service or a platform/i.test(e.message)) &&
    errors.map((e) => e.path).sort().join() === 'fixPlatform,fixService'
  )
}

describe('problems', () => {
  it('rejects both and neither fix', async () => {
    const service = track(
      'services',
      await payload.create({ collection: 'services', data: validService(unique('Fix service')), overrideAccess: true }),
    )
    await assert.rejects(
      payload.create({ collection: 'problems', data: { statement: 'Neither' }, overrideAccess: true }),
      isExactlyOneError,
    )
    const platform = await payload.create({
      collection: 'platforms',
      data: { title: unique('Fix platform'), uses: [{ problem: 'a' }, { problem: 'b' }, { problem: 'c' }] } as never,
      overrideAccess: true,
    })
    try {
      await assert.rejects(
        payload.create({
          collection: 'problems',
          data: { statement: 'Both', fixService: service.id, fixPlatform: platform.id },
          overrideAccess: true,
        }),
        isExactlyOneError,
      )
    } finally {
      await payload.delete({ collection: 'platforms', id: platform.id, overrideAccess: true })
    }
  })

  it('accepts exactly one fix', async () => {
    const service = track(
      'services',
      await payload.create({ collection: 'services', data: validService(unique('One fix')), overrideAccess: true }),
    )
    const doc = track(
      'problems',
      await payload.create({
        collection: 'problems',
        data: { statement: 'One fix', fixService: service.id },
        overrideAccess: true,
      }),
    )
    assert.ok(doc.id)
  })
})

describe('articles', () => {
  it('computes reading time from the body at 220 words a minute', async () => {
    const topic = track('topics', await payload.create({ collection: 'topics', data: { title: unique('Topic') } as never, overrideAccess: true }))
    const words = (n: number) => Array.from({ length: n }, () => 'word').join(' ')
    const body = (n: number) => ({
      root: {
        type: 'root',
        version: 1,
        direction: 'ltr' as const,
        format: '',
        indent: 0,
        children: [
          {
            type: 'paragraph',
            version: 1,
            direction: 'ltr' as const,
            format: '',
            indent: 0,
            children: [{ type: 'text', version: 1, text: words(n), format: 0, detail: 0, mode: 'normal', style: '' }],
          },
        ],
      },
    })
    const long = track(
      'articles',
      await payload.create({
        collection: 'articles',
        data: { title: unique('Long'), topic: topic.id, body: body(441) } as never,
        overrideAccess: true,
      }),
    )
    assert.equal(long.readingTime, 3)
    const short = track(
      'articles',
      await payload.create({
        collection: 'articles',
        data: { title: unique('Short'), topic: topic.id, body: body(5) } as never,
        overrideAccess: true,
      }),
    )
    assert.equal(short.readingTime, 1)
  })
})

describe('pages', () => {
  it('builds nested paths from the parent', async () => {
    const training = track(
      'pages',
      await payload.create({ collection: 'pages', data: { title: unique('Training'), slug: unique('training').replace(/\s/g, '-') }, overrideAccess: true }),
    )
    const base = training.slug
    const teams = track(
      'pages',
      await payload.create({
        collection: 'pages',
        data: { title: 'Teams', slug: 'teams', parent: training.id },
        overrideAccess: true,
      }),
    )
    assert.equal(training.path, `/${base}`)
    assert.equal(teams.path, `/${base}/teams`)
  })

  it('gives the home page the path /', async () => {
    const existing = await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, overrideAccess: true })
    for (const d of existing.docs) await payload.delete({ collection: 'pages', id: d.id, overrideAccess: true })
    const home = track(
      'pages',
      await payload.create({ collection: 'pages', data: { title: 'Home', slug: 'home' }, overrideAccess: true }),
    )
    assert.equal(home.path, '/')
  })
})
