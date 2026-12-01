import { render, screen } from '@testing-library/react'

import { BluebirdSaveTheDateCard } from '~/templates/bluebird/components/save-the-date'

describe('Bluebird save the date card', () => {
  it('links the venue to Google Maps in a new tab', () => {
    render(<BluebirdSaveTheDateCard bride='Jane' groom='John' />)

    const map = screen.getByRole('link', { name: 'View in Google Maps' })
    expect(map).toHaveAttribute(
      'href',
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('John James Audubon Center, Audubon, Pennsylvania')}`
    )
    expect(map).toHaveAttribute('target', '_blank')
  })

  it('labels the map link in the guest language', () => {
    render(<BluebirdSaveTheDateCard bride='Jane' groom='John' mapLabel='Ver en Google Maps' />)

    expect(screen.getByRole('link', { name: 'Ver en Google Maps' })).toBeInTheDocument()
  })

  it('no longer sends guests to the website', () => {
    render(<BluebirdSaveTheDateCard bride='Jane' groom='John' />)

    expect(screen.queryByRole('link', { name: /website/i })).not.toBeInTheDocument()
  })
})
