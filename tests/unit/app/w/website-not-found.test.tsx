import { render, screen } from '@testing-library/react'
import WeddingWebsiteLayout from '~/app/w/[websiteSubUrl]/layout'
import WebsiteNotFound from '~/app/w/[websiteSubUrl]/not-found'

jest.mock('next-intl', () => ({
  NextIntlClientProvider: ({ children }: { children: unknown }) => children,
}))

jest.mock('next-intl/server', () => ({
  getLocale: () => Promise.resolve('en'),
  getMessages: () => Promise.resolve({}),
}))

describe('wedding website not-found page', () => {
  it('stays in the website style with a way back home', () => {
    render(<WebsiteNotFound />)

    expect(screen.getByRole('img', { name: /eastern phoebe/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/couldn.t find that page/i)
    expect(screen.getByRole('link', { name: /back to the website/i })).toHaveAttribute('href', '/')
  })
})

describe('wedding website titles', () => {
  it('drops the platform suffix from every website page title', async () => {
    const { metadata } = await import('~/app/w/[websiteSubUrl]/layout')
    expect(metadata.title).toEqual({ default: 'Wedding Website', template: '%s' })
    expect(WeddingWebsiteLayout).toBeDefined()
  })
})
