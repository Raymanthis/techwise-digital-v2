import assert from 'node:assert/strict'
import { after, describe, it } from 'node:test'

import { closeCms, inMode, loadCms } from './helpers'

after(closeCms)

describe('live mode hides sample records', () => {
  it('listTestimonials returns none', async () => {
    const cms = await loadCms()
    const live = await inMode('live', () => cms.listTestimonials())
    assert.equal(live.length, 0)
  })

  it('listCaseStudies returns none', async () => {
    const cms = await loadCms()
    assert.equal((await inMode('live', () => cms.listCaseStudies())).length, 0)
  })

  it('publicFacts has no reviews, partner status, social links or office hours', async () => {
    const cms = await loadCms()
    const facts = await inMode('live', () => cms.getPublicFacts())
    assert.equal(facts.reviews, undefined)
    assert.equal(facts.partnerStatus, undefined)
    assert.equal(facts.officeHours, undefined)
    assert.equal(facts.teamSizeRange, undefined)
  })

  it('holds the legal line back while the company facts are still sample', async () => {
    const cms = await loadCms()
    const facts = await inMode('live', () => cms.getPublicFacts())
    assert.equal(facts.legalLine, undefined)
  })

  it('applies the same rule in code when the full sheet is read', async () => {
    const cms = await loadCms()
    const sheet = await inMode('staging', () => cms.getFactSheet())
    assert.ok(sheet.reviews?.value?.rating, 'the staging read has the review rating')
    const live = cms.publicFacts(sheet, 'live')
    assert.equal(live.reviews, undefined)
    assert.equal(live.partnerDesignations, undefined)
    assert.ok(live.tagline, 'a fact that is not sample stays')
    assert.ok(live.tradingAddress?.length, 'the trading address is real and stays')
  })

  it('still lists services, platforms and industries, which are not sample records', async () => {
    const cms = await loadCms()
    assert.equal((await inMode('live', () => cms.listServices())).length, 12)
    assert.equal((await inMode('live', () => cms.listPlatforms())).length, 11)
    assert.equal((await inMode('live', () => cms.listIndustries())).length, 10)
  })

  it('shows sample sessions but never as bookable', async () => {
    const cms = await loadCms()
    const sessions = await inMode('live', () => cms.getNextSessions(3))
    assert.ok(sessions.length > 0)
    assert.ok(sessions.every((s) => s.bookable === false))
  })

  it('still finds published pages and services', async () => {
    const cms = await loadCms()
    const home = await inMode('live', () => cms.getPageByPath('/'))
    assert.equal(home?.layout?.length, 12)
  })

  it('does not show draft articles', async () => {
    const cms = await loadCms()
    assert.equal((await inMode('live', () => cms.listArticles())).length, 0)
  })
})

describe('staging mode shows everything', () => {
  it('has the sample testimonials and case studies', async () => {
    const cms = await loadCms()
    assert.equal((await inMode('staging', () => cms.listTestimonials())).length, 6)
    assert.equal((await inMode('staging', () => cms.listCaseStudies())).length, 4)
  })

  it('has the review rating and the legal line', async () => {
    const cms = await loadCms()
    const facts = await inMode('staging', () => cms.getPublicFacts())
    assert.equal(facts.reviews?.source, 'Google reviews')
    assert.match(facts.legalLine ?? '', /Registered in England and Wales/)
  })

  it('reads the draft launch articles', async () => {
    const cms = await loadCms()
    const articles = await inMode('staging', () => cms.listArticles())
    assert.equal(articles.length, 3)
  })

  it('has sample sessions that are bookable', async () => {
    const cms = await loadCms()
    const sessions = await inMode('staging', () => cms.getNextSessions(3))
    assert.ok(sessions.some((s) => s.bookable))
  })
})
