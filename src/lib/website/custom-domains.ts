/**
 * Custom domains for public wedding websites.
 *
 * Configured with `CUSTOM_WEBSITE_DOMAINS="host=subUrl,host2=subUrl2"`. On a
 * configured host, the website is served at the domain root (`/rsvp` instead of
 * `/w/<subUrl>/rsvp`); see `src/proxy.ts`. Read at call time (not module load)
 * so it works in the proxy, server components and tests alike.
 */

const normalizeHost = (host: string): string => host.trim().toLowerCase().replace(/:\d+$/, '')

const readDomains = (): ReadonlyArray<readonly [host: string, subUrl: string]> =>
  (process.env.CUSTOM_WEBSITE_DOMAINS ?? '')
    .split(',')
    .map((entry) => entry.split('='))
    .filter((parts): parts is [string, string] => parts.length === 2 && !!parts[0] && !!parts[1])
    .map(([host, subUrl]) => [normalizeHost(host), subUrl.trim()] as const)

/** The website served on this host, or null when it isn't a custom domain. */
export const getSubUrlForHost = (host: string | null | undefined): string | null => {
  if (!host) return null
  const normalized = normalizeHost(host)
  return readDomains().find(([configured]) => configured === normalized)?.[1] ?? null
}

/** The custom domain configured for a website, or null when it has none. */
export const getCustomDomainForSubUrl = (subUrl: string): string | null =>
  readDomains().find(([, configured]) => configured === subUrl)?.[0] ?? null

/**
 * Base path for links within a website: `''` on its own custom domain,
 * `/w/<subUrl>` everywhere else.
 */
export const websiteBasePath = (subUrl: string, host: string | null | undefined): string =>
  getSubUrlForHost(host) === subUrl ? '' : `/w/${subUrl}`
