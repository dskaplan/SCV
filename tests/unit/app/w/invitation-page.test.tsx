import { render, screen } from '@testing-library/react'
import InvitationPage from '~/app/w/[websiteSubUrl]/invitation/page'
import { BLUEBIRD_TEMPLATE_ID } from '~/templates/catalog'

const mockLoad = jest.fn()
jest.mock('~/app/w/[websiteSubUrl]/_lib/website-base-path', () => ({
  getWebsiteBasePath: async (websiteSubUrl: string) => `/w/${websiteSubUrl}`,
}))
jest.mock('~/app/w/[websiteSubUrl]/_lib/load-visitor-wedding', () => ({
  loadVisitorWedding: (...args: unknown[]) => mockLoad(...args),
}))
jest.mock('~/app/w/[websiteSubUrl]/_lib/website-access', () => ({
  grantWebsiteAccess: jest.fn(),
}))
jest.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NOT_FOUND')
  },
}))
jest.mock('~/components/website/password-page', () => ({
  __esModule: true,
  default: () => <div>Password required</div>,
}))
jest.mock('~/components/website/wedding-surface', () => ({
  __esModule: true,
  default: () => <div>The invitation</div>,
}))

const ready = (overrides: { templateId?: string; rsvp?: boolean; builder?: boolean } = {}) => ({
  loadResult: {
    status: 'ready',
    weddingData: {
      website: {
        templateId: overrides.templateId ?? BLUEBIRD_TEMPLATE_ID,
        isRsvpEnabled: overrides.rsvp ?? true,
      },
      websiteBuilderEnabled: overrides.builder ?? true,
    },
  },
})
const params = Promise.resolve({ websiteSubUrl: 'couple' })

it('shows the invitation once RSVPs are open', async () => {
  mockLoad.mockResolvedValue(ready())
  render(await InvitationPage({ params }))
  expect(screen.getByText('The invitation')).toBeInTheDocument()
})

it.each([
  ['RSVPs are closed', { rsvp: false }],
  ['the website builder is off', { builder: false }],
])('says invitations are to come when %s', async (_, overrides) => {
  mockLoad.mockResolvedValue(ready(overrides))
  render(await InvitationPage({ params }))

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/invitations to come/i)
  expect(screen.getByRole('link', { name: /back to the website/i })).toHaveAttribute(
    'href',
    '/w/couple'
  )
  expect(screen.queryByText('The invitation')).toBeNull()
})
