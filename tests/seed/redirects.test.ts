import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { describe, it } from 'node:test'

import { resolveRedirect } from '../../src/lib/redirects'
import rules from '../../src/redirects.json'

const root = path.resolve(import.meta.dirname, '..', '..')

describe('redirects', () => {
  it('sends old addresses to their new home with a 301', () => {
    assert.deepEqual(resolveRedirect('/training.html', ''), { location: '/training', status: 301 })
    assert.deepEqual(resolveRedirect('/index.html', ''), { location: '/', status: 301 })
    assert.deepEqual(resolveRedirect('/maintenance.html', ''), { location: '/', status: 301 })
  })
  it('keeps the query string, and puts the fragment after it', () => {
    assert.deepEqual(resolveRedirect('/training.html', '?ref=mail'), { location: '/training?ref=mail', status: 301 })
    assert.deepEqual(resolveRedirect('/team', '?a=1'), { location: '/about?a=1#team', status: 301 })
  })
  it('ignores a trailing slash and leaves other paths alone', () => {
    assert.equal(resolveRedirect('/training.html/', '')?.location, '/training')
    assert.equal(resolveRedirect('/training', ''), null)
    assert.equal(resolveRedirect('/', ''), null)
    assert.equal(resolveRedirect('/about', ''), null)
  })
  it('has no redirect that points at itself or at another redirect', () => {
    const froms = new Set(rules.map((r) => r.from))
    for (const rule of rules) {
      assert.notEqual(rule.from, rule.to)
      assert.ok(!froms.has(rule.to.split('#')[0]), `${rule.from} points at another redirect`)
      assert.equal(rule.status, 301)
    }
  })
  it('matches what the build script generates from the audit', () => {
    const before = fs.readFileSync(path.join(root, 'src', 'redirects.json'), 'utf8')
    execFileSync('node', ['scripts/build-redirects.mjs'], { cwd: root, stdio: 'pipe' })
    const after = fs.readFileSync(path.join(root, 'src', 'redirects.json'), 'utf8')
    assert.equal(after, before)
  })
})
