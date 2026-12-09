import type { MetadataRoute } from 'next'

// Private wedding site: ask every crawler to stay out. X-Robots-Tag (security-headers.js) and the
// root layout's robots metadata back this up for crawlers that skip robots.txt.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', disallow: '/' },
  }
}
