import assert from 'node:assert/strict'
import { after, describe, it } from 'node:test'

import { closeCms, inMode, loadClient } from './helpers'

after(closeCms)

// Anonymous REST/GraphQL reads go through Payload's local API with overrideAccess false and no user.
const anonymousArticles = async () => {
  const { getCms } = await loadClient()
  const payload = await getCms()
  return payload.find({ collection: 'articles', depth: 0, limit: 100, overrideAccess: false, draft: true })
}

describe('draft access on articles (anonymous)', () => {
  it('live returns no drafts', async () => {
    const result = await inMode('live', anonymousArticles)
    assert.ok(result.docs.every((d) => d._status === 'published'))
    assert.equal(result.docs.filter((d) => d._status === 'draft').length, 0)
  })

  it('staging returns the seeded drafts', async () => {
    const result = await inMode('staging', anonymousArticles)
    assert.ok(result.docs.filter((d) => d._status === 'draft').length >= 3)
  })
})
