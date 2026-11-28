import assert from 'node:assert/strict'
import { after, describe, it } from 'node:test'

import { closeCms, loadCms } from './helpers'

after(closeCms)

describe('staging queries', () => {
  it('getNextSessions(3) returns three future sessions, earliest first', async () => {
    const { getNextSessions } = await loadCms()
    const sessions = await getNextSessions(3)
    assert.equal(sessions.length, 3)
    const times = sessions.map((s) => new Date(s.startsAt).getTime())
    assert.deepEqual([...times].sort((a, b) => a - b), times)
    assert.ok(times.every((t) => t > Date.now()))
    for (const s of sessions) {
      assert.equal(typeof s.course.title, 'string')
      assert.equal(typeof s.seatsLeft, 'number')
      assert.equal(typeof s.bookable, 'boolean')
    }
  })

  it('getMegaMenus builds the services menu as two groups of seven and five', async () => {
    const { getMegaMenus } = await loadCms()
    const menus = await getMegaMenus()
    assert.deepEqual(menus.map((m) => m.kind), ['services', 'platforms', 'industries', 'training'])
    const services = menus.find((m) => m.kind === 'services')!
    assert.deepEqual(services.columns.map((c) => c.links.length), [7, 5])
    assert.deepEqual(services.columns.map((c) => c.title), ['Consulting & Delivery', 'Managed Services'])
    assert.equal(services.featured?.href, '/how-we-work')
    assert.equal(services.featured?.title, 'Three steps, from discovery to support.')
  })

  it('getMegaMenus builds platforms by family, industries by group and training from sessions', async () => {
    const { getMegaMenus } = await loadCms()
    const menus = await getMegaMenus()
    const platforms = menus.find((m) => m.kind === 'platforms')!
    assert.equal(platforms.columns.reduce((n, c) => n + c.links.length, 0), 11)
    assert.equal(platforms.featured?.eyebrow, 'Latest article')
    const industries = menus.find((m) => m.kind === 'industries')!
    assert.deepEqual(industries.columns.map((c) => c.links.length), [3, 4, 3])
    const training = menus.find((m) => m.kind === 'training')!
    assert.equal(training.columns[0].title, 'Next sessions')
    assert.equal(training.columns[0].links.length, 3)
    assert.equal(training.featured?.eyebrow, 'Next session')
  })

  it('listServices filters by group and by need, in menu order', async () => {
    const { listServices } = await loadCms()
    assert.equal((await listServices({ group: 'managed-services' })).length, 5)
    const all = await listServices()
    assert.deepEqual(all.map((s) => s.order), [...all.map((s) => s.order)].sort((a, b) => (a ?? 0) - (b ?? 0)))
    const skill = await listServices({ needs: 'skill-up' })
    assert.deepEqual(skill.map((s) => s.slug), ['learning-skills'])
  })

  it('listProblems fills in the fix and keeps six for the home page', async () => {
    const { listProblems } = await loadCms()
    assert.equal((await listProblems()).length, 15)
    const home = await listProblems({ home: true, limit: 6 })
    assert.equal(home.length, 6)
    for (const p of home) {
      assert.ok(p.fix, p.statement)
      assert.match(p.fix.href, /^\/(services|platforms)\/[a-z0-9-]+$/)
      assert.ok(p.fix.title.length > 0)
    }
  })

  it('listArticles returns newest first with topic and image filled in, and filters by topic', async () => {
    const { listArticles } = await loadCms()
    const articles = await listArticles({ limit: 3 })
    assert.equal(articles.length, 3)
    const dates = articles.map((a) => new Date(a.publishedAt ?? 0).getTime())
    assert.deepEqual([...dates].sort((a, b) => b - a), dates)
    for (const a of articles) {
      assert.equal(typeof a.topic, 'object')
      assert.equal(typeof a.image, 'object')
    }
    const bc = await listArticles({ topic: 'business-central' })
    assert.equal(bc.length, 1)
  })

  it('getPageByPath finds the home page with its twelve blocks in order', async () => {
    const { getPageByPath } = await loadCms()
    const home = await getPageByPath('/')
    assert.ok(home)
    assert.deepEqual(
      home.layout?.map((b) => b.blockType),
      ['hero', 'proofStrip', 'familyCards', 'problemRows', 'serviceAccordion', 'processSteps', 'platformRow', 'industryRail', 'proofBand', 'upcomingSessions', 'latestArticles', 'ctaBand'],
    )
    const hero = home.layout?.[0]
    assert.equal(hero?.blockType, 'hero')
    if (hero?.blockType === 'hero') assert.equal(typeof hero.image, 'object')
    assert.equal(await getPageByPath('/no/such/page'), null)
  })

  it('the globals read', async () => {
    const { getFooter, getHeader, getHowWeWork, getSeoDefaults, getSwitches } = await loadCms()
    assert.equal((await getHeader()).nav?.length, 7)
    assert.equal((await getFooter()).columns?.length, 4)
    const how = await getHowWeWork()
    assert.equal(how.steps?.length, 3)
    assert.equal(how.addOns?.length, 6)
    assert.equal((await getSwitches()).bookingCutoffHours, 24)
    assert.ok((await getSeoDefaults()).siteName)
  })
})
