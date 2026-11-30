import { render, screen } from '@testing-library/react'

import { BluebirdHome } from '~/templates/bluebird/components/home'
import { resolveTemplate } from '~/templates/registry'

// Minimal wedding data; null image urls keep next/image out of the render.
const wedding = {
  groomFirstName: 'David',
  groomLastName: 'K',
  brideFirstName: 'Micaela',
  brideLastName: 'M',
  date: { standardFormat: 'June 12, 2027', numberFormat: '6/12/2027' },
  daysRemaining: 100,
  sections: [],
  events: [
    {
      id: 'e2',
      name: 'Reception',
      date: new Date('2027-06-12T00:00:00.000Z'),
      startTime: '18:30',
      endTime: null,
      venue: 'The Barn',
      attire: null,
      description: null,
    },
    {
      id: 'e1',
      name: 'Ceremony',
      date: new Date('2027-06-12T00:00:00.000Z'),
      startTime: '17:00',
      endTime: null,
      venue: 'By the creek',
      attire: 'Garden cocktail',
      description: null,
    },
  ],
  website: {
    headerImageUrl: null,
    coverPhotoUrl: null,
    isRsvpEnabled: true,
    coupleImageUrls: [],
    introText: '',
  },
}

describe('Bluebird home', () => {
  it('is registered as its own template', () => {
    expect(resolveTemplate('bluebird').id).toBe('bluebird')
  })

  it('shows the couple and the date', () => {
    render(<BluebirdHome path='/w/md' weddingData={wedding as never} />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Micaela & David')
    expect(screen.getAllByText(/June 12, 2027/).length).toBeGreaterThan(0)
  })

  it('lists events in chronological order', () => {
    render(<BluebirdHome path='/w/md' weddingData={wedding as never} />)

    const names = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(names).toEqual(['Ceremony', 'Reception'])
    expect(screen.getByText('5:00 pm')).toBeInTheDocument()
    expect(screen.getByText('6:30 pm')).toBeInTheDocument()
  })

  it('links to the RSVP page only when RSVP is open', () => {
    const { unmount } = render(<BluebirdHome path='/w/md' weddingData={wedding as never} />)
    expect(screen.getAllByRole('link', { name: /rsvp/i })[0]).toHaveAttribute('href', '/w/md/rsvp')
    unmount()

    const closed = { ...wedding, website: { ...wedding.website, isRsvpEnabled: false } }
    render(<BluebirdHome path='/w/md' weddingData={closed as never} />)
    expect(screen.queryByRole('link', { name: /rsvp/i })).not.toBeInTheDocument()
  })
})
