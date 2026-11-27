import type { CloudConfig } from './cloud.types'

/**
 * Whether the "Powered by Quackback" badge should render on the portal,
 * widget, and branded emails.
 *
 * Self-hosted (cloud disabled) always shows it. `isEntitled('hideBranding')` is
 * the wrong check: that function is true when cloud is off, which would hide
 * the badge on every OSS install.
 *
 * Fork change (hmseeb/quackback): a self-hosted install hides it with
 * HIDE_POWERED_BY=true. Cloud keeps its entitlement rule.
 */
export function shouldShowPoweredBy(config: CloudConfig): boolean {
  if (!config.enabled) return process.env.HIDE_POWERED_BY !== 'true'
  return config.entitlements.hideBranding !== true
}
