/**
 * Fork change (hmseeb/quackback): where the portal's logo goes. PORTAL_HOME_URL
 * sends it to the company's own site; unset or not an http(s) address, it goes
 * to the board as upstream does.
 */
export function parsePortalHomeUrl(raw: string | undefined | null): string | null {
  const value = raw?.trim()
  if (!value) return null
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null
  } catch {
    return null
  }
}

/** The bootstrap's field: `{ portalHomeUrl }` when set, else nothing, so other installs' documents are unchanged. */
export function portalHomeField(raw: string | undefined | null): { portalHomeUrl?: string } {
  const url = parsePortalHomeUrl(raw)
  return url ? { portalHomeUrl: url } : {}
}
