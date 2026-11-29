import { headers } from 'next/headers'

import { websiteBasePath } from '~/lib/website/custom-domains'

/**
 * Base path for links within a website for the current request: `''` when the
 * guest is on the website's custom domain, `/w/<subUrl>` otherwise.
 */
export async function getWebsiteBasePath(websiteSubUrl: string): Promise<string> {
  return websiteBasePath(websiteSubUrl, (await headers()).get('host'))
}
