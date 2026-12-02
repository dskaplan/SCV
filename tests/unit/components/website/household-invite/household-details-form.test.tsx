import { fireEvent, render, screen, waitFor } from '@testing-library/react'

import { HouseholdDetailsForm } from '~/components/website/household-invite/household-details-form'
import type { HouseholdInviteData } from '~/server/application/household-invite/household-invite.service'

jest.mock('next-intl', () => ({ useTranslations: () => (key: string) => key }))

const household = {
  address1: null,
  address2: null,
  city: null,
  state: null,
  zipCode: null,
  country: null,
}

const guest = (id: number, firstName: string) => ({
  id,
  firstName,
  lastName: 'Graber',
  email: null,
})

function renderForm(overrides: Partial<typeof household> = {}, guests = [guest(1, 'Brady')]) {
  const inviteData = {
    household: { ...household, ...overrides },
    guests,
  } as unknown as HouseholdInviteData
  render(<HouseholdDetailsForm inviteData={inviteData} action={jest.fn()} inviteHref='/back' />)
}

const zippopotamResponse = {
  country: 'United States',
  places: [{ 'place name': 'Audubon', state: 'Pennsylvania', 'state abbreviation': 'PA' }],
}

const mockFetch = jest.fn()

describe('HouseholdDetailsForm address', () => {
  beforeEach(() => {
    mockFetch.mockReset()
    global.fetch = mockFetch
  })

  it('should let the browser autofill the mailing address', () => {
    renderForm()

    expect(screen.getByLabelText('streetAddress')).toHaveAttribute('autocomplete', 'address-line1')
    expect(screen.getByLabelText('aptSuite')).toHaveAttribute('autocomplete', 'address-line2')
    expect(screen.getByLabelText('city')).toHaveAttribute('autocomplete', 'address-level2')
    expect(screen.getByLabelText('stateProvince')).toHaveAttribute('autocomplete', 'address-level1')
    expect(screen.getByLabelText('postalCode')).toHaveAttribute('autocomplete', 'postal-code')
    expect(screen.getByLabelText('country')).toHaveAttribute('autocomplete', 'country-name')
  })

  it('should ask for street, unit and zip code before city, state and country', () => {
    renderForm()

    const order = ['address1', 'address2', 'zipCode', 'city', 'state', 'country']
    const names = Array.from(document.querySelectorAll('input'))
      .map((input) => input.name)
      .filter((name) => order.includes(name))
    expect(names).toEqual(order)
  })

  it('should fill city, state and country from a US zip code', async () => {
    mockFetch.mockResolvedValue({ ok: true, json: async () => zippopotamResponse })
    renderForm()

    const zip = screen.getByLabelText('postalCode')
    fireEvent.change(zip, { target: { value: '19403' } })
    fireEvent.blur(zip)

    await waitFor(() => expect(screen.getByLabelText('city')).toHaveValue('Audubon'))
    expect(screen.getByLabelText('stateProvince')).toHaveValue('PA')
    expect(screen.getByLabelText('country')).toHaveValue('United States')
  })

  it('should not overwrite a city or state the guest already entered', async () => {
    mockFetch.mockResolvedValue({ ok: true, json: async () => zippopotamResponse })
    renderForm({ city: 'Oaks', state: 'Penna' })

    const zip = screen.getByLabelText('postalCode')
    fireEvent.change(zip, { target: { value: '19403' } })
    fireEvent.blur(zip)

    await waitFor(() => expect(screen.getByLabelText('country')).toHaveValue('United States'))
    expect(screen.getByLabelText('city')).toHaveValue('Oaks')
    expect(screen.getByLabelText('stateProvince')).toHaveValue('Penna')
  })

  it('should not look up anything that is not a US zip code', () => {
    renderForm()

    const zip = screen.getByLabelText('postalCode')
    fireEvent.change(zip, { target: { value: 'SW1A 1AA' } })
    fireEvent.blur(zip)

    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('should not look up a zip code when another country is entered', () => {
    renderForm({ country: 'Mexico' })

    const zip = screen.getByLabelText('postalCode')
    fireEvent.change(zip, { target: { value: '06700' } })
    fireEvent.blur(zip)

    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('should leave the address alone when the zip code is unknown', async () => {
    mockFetch.mockResolvedValue({ ok: false, json: async () => ({}) })
    renderForm()

    const zip = screen.getByLabelText('postalCode')
    fireEvent.change(zip, { target: { value: '00000' } })
    fireEvent.blur(zip)

    await waitFor(() => expect(mockFetch).toHaveBeenCalled())
    expect(screen.getByLabelText('city')).toHaveValue('')
    expect(screen.getByLabelText('country')).toHaveValue('')
  })
})

describe('HouseholdDetailsForm guest emails', () => {
  it('should mark every email after the first guest as optional', () => {
    renderForm({}, [guest(1, 'Brady'), guest(2, 'Chandler'), guest(3, 'Sam')])

    const emails = screen.getAllByLabelText('email')
    expect(emails.map((input) => input.getAttribute('placeholder'))).toEqual([
      null,
      'optional',
      'optional',
    ])
  })
})
