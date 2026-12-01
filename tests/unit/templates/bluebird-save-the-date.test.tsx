import { render, screen } from '@testing-library/react'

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
})
