import { createServerFn } from '@tanstack/react-start'

/** Public: where the portal's logo goes (fork: PORTAL_HOME_URL), or null for the board. */
export const getPortalHomeUrlFn = createServerFn({ method: 'GET' }).handler(async () => {
  const { parsePortalHomeUrl } = await import('@/lib/shared/portal-home-url')
  return parsePortalHomeUrl(process.env.PORTAL_HOME_URL)
})
