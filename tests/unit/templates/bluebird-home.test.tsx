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

  it('shows the couple', () => {
    render(<BluebirdHome path='/w/md' weddingData={wedding as never} />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Micaela & David')
  })

  it("shows only the couple's own details, no placeholder copy", () => {
    render(<BluebirdHome path='/w/md' weddingData={wedding as never} />)

    expect(screen.queryByText(/specimen/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/the motif/i)).not.toBeInTheDocument()
  })

  it('leaves the schedule off the home page', () => {
    render(<BluebirdHome path='/w/md' weddingData={wedding as never} />)

    expect(screen.queryByText(/the day/i)).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Ceremony' })).not.toBeInTheDocument()
  })

  it('shows the date above the venue', () => {
    render(<BluebirdHome path='/w/md' weddingData={wedding as never} />)

    const date = screen.getByText('Saturday, 11 September 2027')
    const venue = screen.getByText('John James Audubon Center')
    expect(date.compareDocumentPosition(venue) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('ends without the initials seal', () => {
    render(<BluebirdHome path='/w/md' weddingData={wedding as never} />)

    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument()
    expect(screen.queryByText('2027')).not.toBeInTheDocument()
  })

  it("answers the couple's FAQ", () => {
    const withFaq = {
      ...wedding,
      sections: [
        {
          id: 's-faq',
          type: 'FAQ',
          isEnabled: true,
          position: 7,
          content: {
            heading: 'Questions & Answers',
            items: [{ question: 'Will there be snacks?', answer: 'Yes.' }],
          },
        },
      ],
    }
    render(<BluebirdHome path='/w/md' weddingData={withFaq as never} />)

    expect(
      screen.getByRole('heading', { level: 2, name: 'Questions & Answers' })
    ).toBeInTheDocument()
    expect(screen.getByText('Will there be snacks?')).toBeInTheDocument()
    expect(screen.getByText('Yes.')).toBeInTheDocument()
  })

  it('says the schedule and accommodations are coming, between the couple and the FAQ', () => {
    const withFaq = {
      ...wedding,
      sections: [
        {
          id: 's-faq',
          type: 'FAQ',
          isEnabled: true,
          position: 7,
          content: { heading: 'Questions & Answers', items: [{ question: 'Q?', answer: 'A.' }] },
        },
      ],
    }
    render(<BluebirdHome path='/w/md' weddingData={withFaq as never} />)

    const notice = screen.getByText(/schedule and accommodations coming soon/i)
    const names = screen.getByRole('heading', { level: 1 })
    const faq = screen.getByRole('heading', { level: 2, name: 'Questions & Answers' })
    expect(names.compareDocumentPosition(notice) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(notice.compareDocumentPosition(faq) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('leaves the FAQ off when there are no questions', () => {
    render(<BluebirdHome path='/w/md' weddingData={wedding as never} />)

    expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument()
    expect(screen.getByText(/schedule and accommodations coming soon/i)).toBeInTheDocument()
  })

  it('lays out the welcome card as date, names, then place', () => {
    render(<BluebirdHome path='/w/md' weddingData={wedding as never} />)

    const date = screen.getByText('Saturday, 11 September 2027')
    const names = screen.getByRole('heading', { level: 1 })
    const venue = screen.getByText('John James Audubon Center')
    expect(date.compareDocumentPosition(names) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(names.compareDocumentPosition(venue) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('pencils the venue in the couple’s hand, as on the save the date', () => {
    render(<BluebirdHome path='/w/md' weddingData={wedding as never} />)

    expect(screen.getByText('John James Audubon Center').className).toContain('tpl-script-font')
    expect(screen.getByText('Audubon, Pennsylvania')).toBeInTheDocument()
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
