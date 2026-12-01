import { fireEvent, render, screen } from '@testing-library/react'

import { BluebirdSaveTheDateCard } from '~/templates/bluebird/components/save-the-date'

describe('Bluebird save the date card', () => {
  it('opens the venue town in Google Maps in a new tab', () => {
    render(<BluebirdSaveTheDateCard bride='Jane' groom='John' />)

    const town = screen.getByRole('link', { name: 'Audubon, Pennsylvania' })
    expect(town).toHaveAttribute(
      'href',
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('John James Audubon Center, Audubon, Pennsylvania')}`
    )
    expect(town).toHaveAttribute('target', '_blank')
  })

  it('has no separate map or website button', () => {
    render(<BluebirdSaveTheDateCard bride='Jane' groom='John' />)

    expect(screen.queryByRole('link', { name: /google maps|website/i })).not.toBeInTheDocument()
  })

  const household = (updated: boolean) => ({
    names: ['Maddy Salzman & Guest'],
    updateHref: '/w/x/save-the-date/update',
    updated,
    labels: {
      updateDetails: 'Update your details',
      detailsUpdated: 'Your details were updated.',
      note: 'Formal invitation to come.',
    },
  })

  it('lets guests say hello to the bluebirds, as on the home page', () => {
    render(<BluebirdSaveTheDateCard bride='Jane' groom='John' />)

    expect(screen.queryByText('tur-a-lee')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /say hello to the bluebirds/i }))
    expect(screen.getByText('tur-a-lee')).toBeInTheDocument()
  })

  it('has the bluebirds sing once to thank a guest who just updated their details', () => {
    render(<BluebirdSaveTheDateCard bride='Jane' groom='John' household={household(true)} />)

    expect(screen.getByText('Your details were updated.')).toBeInTheDocument()
    expect(screen.getByText('tur-a-lee')).toBeInTheDocument()
  })

  it('keeps the bluebirds quiet on an ordinary visit', () => {
    render(<BluebirdSaveTheDateCard bride='Jane' groom='John' household={household(false)} />)

    expect(screen.queryByText('tur-a-lee')).not.toBeInTheDocument()
  })
})
