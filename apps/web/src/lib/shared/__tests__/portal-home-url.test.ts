import { describe, expect, it } from 'vitest'
import { parsePortalHomeUrl } from '../portal-home-url'

describe('parsePortalHomeUrl (fork: PORTAL_HOME_URL)', () => {
  it('keeps an http(s) address', () => {
    expect(parsePortalHomeUrl('https://www.outlo.io/')).toBe('https://www.outlo.io/')
    expect(parsePortalHomeUrl(' http://localhost:3000 ')).toBe('http://localhost:3000/')
  })

  it('ignores anything else, so the logo keeps going to the board', () => {
    for (const v of [
      undefined,
      '',
      '   ',
      'www.outlo.io',
      'javascript:alert(1)',
      'ftp://x.example',
      '/home',
    ])
      expect(parsePortalHomeUrl(v)).toBeNull()
  })
})
