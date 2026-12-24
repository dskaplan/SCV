import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import type { Event } from '~/app/utils/shared-types'

const mockCreate = jest.fn()
const mockToastError = jest.fn()

jest.mock('next/navigation', () => ({ useRouter: () => ({ refresh: jest.fn() }) }))
jest.mock('sonner', () => ({
  toast: { success: jest.fn(), error: (message: string) => mockToastError(message) },
}))
jest.mock('~/components/guest-list/self-invite-link-manager', () => ({
  SelfInviteLinkManager: () => null,
}))
jest.mock('~/components/forms/guest/tags-modal', () => ({ TagsModal: () => null }))
jest.mock('~/trpc/react', () => {
  const idle = { mutate: jest.fn(), isPending: false }
  return {
    api: {
      useUtils: () => ({}),
      guestTag: { getAll: { useQuery: () => ({ data: [] }) } },
      household: {
        create: { useMutation: () => ({ mutate: mockCreate, isPending: false }) },
        update: { useMutation: () => idle },
        delete: { useMutation: () => idle },
      },
    },
  }
})

import GuestForm from '~/components/forms/guest-form'

const events = [{ id: 'event-1', name: 'Wedding', date: null }] as unknown as Event[]

const save = async () => {
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Save & Close' }))
  })
}

const expectSaveUsableAgain = () =>
  waitFor(() => expect(screen.getByRole('button', { name: 'Save & Close' })).toBeEnabled())

describe('GuestForm validation on save', () => {
  beforeEach(() => {
    render(<GuestForm events={events} prefillFormData={undefined} />)
  })

  it('should show what is missing instead of spinning forever', async () => {
    await save()

    expect(await screen.findByText('First name required')).toBeInTheDocument()
    expect(mockToastError).toHaveBeenCalledWith('Please fix the form errors')
    await expectSaveUsableAgain()
    expect(mockCreate).not.toHaveBeenCalled()
  })

  it('should explain that a primary contact is needed', async () => {
    fireEvent.change(screen.getByLabelText(/First Name/), { target: { value: 'Ada' } })
    fireEvent.click(screen.getByLabelText('Primary Contact'))
    await save()

    expect(
      await screen.findByText('Exactly one guest must be marked as primary contact')
    ).toBeInTheDocument()
    await expectSaveUsableAgain()
    expect(mockCreate).not.toHaveBeenCalled()
  })

  it('should save a guest whose email was typed and then cleared', async () => {
    fireEvent.change(screen.getByLabelText(/First Name/), { target: { value: 'Ada' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: '' } })
    await save()

    await waitFor(() => expect(mockCreate).toHaveBeenCalled())
    expect(mockCreate.mock.calls[0]?.[0].guestParty[0]).toMatchObject({
      firstName: 'Ada',
      email: null,
    })
  })
})
