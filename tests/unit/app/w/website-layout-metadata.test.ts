import { generateMetadata } from '~/app/w/[websiteSubUrl]/layout'

jest.mock('~/app/w/[websiteSubUrl]/_lib/website-base-path', () => ({
  getWebsiteBasePath: async (websiteSubUrl: string) => `/w/${websiteSubUrl}`,
}))

jest.mock('next-intl', () => ({ NextIntlClientProvider: jest.fn() }))

jest.mock('next-intl/server', () => ({
  getLocale: jest.fn(),
  getMessages: jest.fn(),
}))

describe('wedding website layout metadata', () => {
  // Declared once at the layout so every guest page (save the date, invitation, RSVP, …)
  // shows the website's own favicon instead of the platform one.
  it('drops the platform suffix from every website page title', async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ websiteSubUrl: 'john-and-jane' }),
    })

    // Absolute, so a page without its own title never inherits the platform's "| OSWP".
    expect(metadata.title).toEqual({ absolute: 'Wedding Website', template: '%s' })
  })

  it('points every page under the website at its per-website favicon', async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ websiteSubUrl: 'john-and-jane' }),
    })

    expect(metadata.icons).toEqual([
      { rel: 'icon', url: '/w/john-and-jane/icon', type: 'image/png', sizes: '32x32' },
    ])
  })
})
