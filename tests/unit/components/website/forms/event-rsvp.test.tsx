import { fireEvent, render, screen } from '@testing-library/react'

import type { Event, Guest } from '~/app/utils/shared-types'
import EventRsvpForm from '~/components/website/forms/steps/event-rsvp'

jest.mock('next-intl', () => ({
  useTranslations: (namespace: string) => (key: string) => `${namespace}.${key}`,
}))

const mockUpdateRsvpForm = jest.fn()
const mockFormState = { rsvpResponses: [], tagAlongNames: {} }

jest.mock('~/components/contexts/rsvp-form-context', () => ({
  useRsvpForm: () => mockFormState,
  useUpdateRsvpForm: () => mockUpdateRsvpForm,
}))

const event = { id: 'event-1', name: 'Ceremony', date: null } as unknown as Event

const guest = (overrides: Partial<Guest>): Guest =>
  ({
    id: 1,
    firstName: 'Danny',
    lastName: 'Wolf',
    isTagAlong: false,
    ...overrides,
  }) as Guest

const host = guest({})
const plusOne = guest({ id: 2, firstName: 'Plus One', lastName: '', isTagAlong: true })

const acceptFor = (index: number) =>
  fireEvent.click(screen.getAllByRole('button', { name: 'rsvp.accept' })[index] as HTMLElement)

describe('EventRsvpForm plus-one names', () => {
  beforeEach(() => mockUpdateRsvpForm.mockReset())

  it('should ask for the plus-one name once they are accepted', () => {
    render(<EventRsvpForm event={event} invitedGuests={[host, plusOne]} goNext={jest.fn()} />)

    expect(screen.queryByLabelText('rsvp.plusOneFirstName')).not.toBeInTheDocument()
    acceptFor(1)

    expect(screen.getByLabelText('rsvp.plusOneFirstName')).toHaveValue('')
    expect(screen.getByLabelText('rsvp.plusOneLastName')).toBeInTheDocument()
  })

  it('should require a first name for an accepted plus-one before continuing', () => {
    render(<EventRsvpForm event={event} invitedGuests={[host, plusOne]} goNext={jest.fn()} />)
    acceptFor(1)
    acceptFor(0)

    const continueButton = screen.getByRole('button', { name: 'common.continue' })
    expect(continueButton).toBeDisabled()

    fireEvent.change(screen.getByLabelText('rsvp.plusOneFirstName'), {
      target: { value: 'Sam' },
    })
    expect(continueButton).toBeEnabled()
  })

  it('should save the plus-one name with the responses', () => {
    const goNext = jest.fn()
    render(<EventRsvpForm event={event} invitedGuests={[host, plusOne]} goNext={goNext} />)
    acceptFor(1)
    acceptFor(0)
    fireEvent.change(screen.getByLabelText('rsvp.plusOneFirstName'), {
      target: { value: 'Sam' },
    })
    fireEvent.change(screen.getByLabelText('rsvp.plusOneLastName'), {
      target: { value: 'Rivera' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'common.continue' }))

    expect(mockUpdateRsvpForm).toHaveBeenCalledWith(
      expect.objectContaining({
        tagAlongNames: { 2: { firstName: 'Sam', lastName: 'Rivera' } },
      })
    )
    expect(goNext).toHaveBeenCalled()
  })

  it('should prefill a plus-one the couple already named', () => {
    const named = guest({ id: 3, firstName: 'Alex', lastName: 'Kim', isTagAlong: true })
    render(<EventRsvpForm event={event} invitedGuests={[host, named]} goNext={jest.fn()} />)
    acceptFor(1)

    expect(screen.getByLabelText('rsvp.plusOneFirstName')).toHaveValue('Alex')
  })
})
