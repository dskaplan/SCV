import { render, screen } from '@testing-library/react'

const mockGetPublicWeddingSummary = jest.fn()

jest.mock('~/server/application/household-invite', () => ({
  householdInviteService: {
    getPublicWeddingSummary: (...args: unknown[]) => mockGetPublicWeddingSummary(...args),
  },
}))

jest.mock('~/app/w/[websiteSubUrl]/_lib/website-base-path', () => ({
  getWebsiteBasePath: async (websiteSubUrl: string) => `/w/${websiteSubUrl}`,
}))

const translations: Record<string, string> = {
  saveTheDate: 'Save the date',
  couldNotOpen: 'We could not open this invitation.',
  invalidLinkDescription: 'This invite link may be expired or mistyped.',
  viewWebsite: 'View our website',
}

jest.mock('next-intl/server', () => ({
  getTranslations: () => Promise.resolve((key: string) => translations[key] ?? key),
}))

import { InvalidHouseholdInvite } from '~/components/website/household-invite/invalid-household-invite'

const summary = {
  groomFirstName: 'David',
  brideFirstName: 'Micaela',
  date: null,
  venue: null,
}

describe('InvalidHouseholdInvite', () => {
  beforeEach(() => mockGetPublicWeddingSummary.mockReset())

  it('shows the Bluebird error card, with a way back to the website, for a Bluebird wedding', async () => {
    mockGetPublicWeddingSummary.mockResolvedValue({ ...summary, templateId: 'bluebird' })

    render(await InvalidHouseholdInvite({ websiteSubUrl: 'hi' }))

    expect(screen.getByRole('img', { name: /eastern bluebirds/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'We could not open this invitation.'
    )
    expect(screen.getByRole('link', { name: /view our website/i })).toHaveAttribute('href', '/w/hi')
  })

  it('never shows the internal website slug to guests', async () => {
    mockGetPublicWeddingSummary.mockResolvedValue({ ...summary, templateId: 'classic' })

    render(await InvalidHouseholdInvite({ websiteSubUrl: 'hi' }))

    expect(screen.queryByText('hi')).not.toBeInTheDocument()
    expect(screen.getByText('We could not open this invitation.')).toBeInTheDocument()
  })
})
