import {
  getCustomDomainForSubUrl,
  getSubUrlForHost,
  websiteBasePath,
} from '~/lib/website/custom-domains'

describe('custom website domains', () => {
  const original = process.env.CUSTOM_WEBSITE_DOMAINS

  beforeEach(() => {
    process.env.CUSTOM_WEBSITE_DOMAINS = 'www.ourwedding.com=hi, Other.Example=jane-and-john'
  })

  afterEach(() => {
    process.env.CUSTOM_WEBSITE_DOMAINS = original
  })

  describe('getSubUrlForHost', () => {
    it('should map a configured host to its website', () => {
      expect(getSubUrlForHost('www.ourwedding.com')).toBe('hi')
    })

    it('should ignore host case and port', () => {
      expect(getSubUrlForHost('WWW.OurWedding.com:443')).toBe('hi')
      expect(getSubUrlForHost('other.example')).toBe('jane-and-john')
    })

    it('should return null for unknown or missing hosts', () => {
      expect(getSubUrlForHost('micaelol123.vercel.app')).toBeNull()
      expect(getSubUrlForHost(null)).toBeNull()
    })

    it('should return null when nothing is configured', () => {
      delete process.env.CUSTOM_WEBSITE_DOMAINS
      expect(getSubUrlForHost('www.ourwedding.com')).toBeNull()
    })
  })

  describe('getCustomDomainForSubUrl', () => {
    it('should return the custom domain for a website', () => {
      expect(getCustomDomainForSubUrl('jane-and-john')).toBe('other.example')
    })

    it('should return null for a website without a custom domain', () => {
      expect(getCustomDomainForSubUrl('someone-else')).toBeNull()
    })
  })

  describe('websiteBasePath', () => {
    it('should drop the /w/<slug> prefix on the website custom domain', () => {
      expect(websiteBasePath('hi', 'www.ourwedding.com')).toBe('')
    })

    it('should keep the /w/<slug> prefix on any other host', () => {
      expect(websiteBasePath('hi', 'micaelol123.vercel.app')).toBe('/w/hi')
      expect(websiteBasePath('hi', 'other.example')).toBe('/w/hi')
      expect(websiteBasePath('hi', null)).toBe('/w/hi')
    })
  })
})
