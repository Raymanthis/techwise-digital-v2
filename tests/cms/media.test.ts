import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import './helpers'

import type { Media } from '../../src/payload-types'
// Imported after the helpers have stubbed `server-only`.
const { mediaAlt, mediaSrc, mediaSrcSet } = await import('../../src/lib/cms/media')

const doc = {
  id: 1,
  alt: 'Two colleagues look at a screen.',
  url: '/api/media/file/a.webp',
  sizes: {
    thumb: { url: '/api/media/file/a-480.webp', width: 480 },
    card: { url: '/api/media/file/a-960.webp', width: 960 },
    hero: { url: '/api/media/file/a-1920.webp', width: 1920 },
  },
} as unknown as Media

describe('media helpers', () => {
  it('picks the size asked for, and the original', () => {
    assert.equal(mediaSrc(doc, 'card'), '/api/media/file/a-960.webp')
    assert.equal(mediaSrc(doc, 'original'), '/api/media/file/a.webp')
  })
  it('falls back to the original when a size was not generated', () => {
    assert.equal(mediaSrc({ ...doc, sizes: {} } as Media, 'hero'), '/api/media/file/a.webp')
  })
  it('builds a srcset, narrowest first', () => {
    assert.equal(
      mediaSrcSet(doc),
      '/api/media/file/a-480.webp 480w, /api/media/file/a-960.webp 960w, /api/media/file/a-1920.webp 1920w',
    )
  })
  it('passes the alt text through exactly', () => {
    assert.equal(mediaAlt(doc), 'Two colleagues look at a screen.')
  })
  it('returns null for no media, so the slot is left out', () => {
    for (const empty of [null, undefined, 5]) {
      assert.equal(mediaSrc(empty, 'card'), null)
      assert.equal(mediaSrcSet(empty), null)
      assert.equal(mediaAlt(empty), null)
    }
  })
})
