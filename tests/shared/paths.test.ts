import { describe, expect, it } from 'vitest'
import { normalizeFileUrl } from '../../src/shared/paths'

describe('normalizeFileUrl', () => {
  it('strips the file:// scheme', () => {
    expect(normalizeFileUrl('file:///Users/me/movie.mp4')).toBe('/Users/me/movie.mp4')
  })

  it('decodes percent-encoded characters', () => {
    expect(normalizeFileUrl('file:///Users/me/My%20Movie.mp4')).toBe('/Users/me/My Movie.mp4')
  })

  it('leaves a plain path unchanged', () => {
    expect(normalizeFileUrl('/Users/me/movie.mp4')).toBe('/Users/me/movie.mp4')
  })
})
