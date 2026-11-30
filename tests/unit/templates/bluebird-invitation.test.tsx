import { render, screen } from '@testing-library/react'

import { BluebirdInvitation } from '~/templates/bluebird/components/invitation'
import { resolveTemplate } from '~/templates/registry'

const wedding = {
  brideFirstName: 'Micaela',
  groomFirstName: 'David',
  sections: [],
  events: [],
  invitation: undefined,
  website: { isRsvpEnabled: true },
}

describe('Bluebird invitation', () => {
  it('is the Bluebird template’s own invitation', () => {
    expect(resolveTemplate('bluebird').components.Invitation).toBe(BluebirdInvitation)
  })

  it('invites the guest in the couple’s voice, names first', () => {
    render(<BluebirdInvitation path='/w/md' weddingData={wedding as never} />)

    expect(screen.getByText(/we would love for you to join us as we marry/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Micaela & David')
  })

  it('opens with the same engraved phoebe as the home page and save the date', () => {
    render(<BluebirdInvitation path='/w/md' weddingData={wedding as never} />)

    expect(screen.getByRole('img', { name: /eastern phoebe/i })).toHaveAttribute(
      'src',
      expect.stringContaining('home-phoebe')
    )
  })

  it('walks the guest through the evening, in order, to the reply', () => {
    render(<BluebirdInvitation path='/w/md' weddingData={wedding as never} />)

    const stops = screen.getAllByRole('listitem').map((item) => item.textContent)
    expect(stops).toEqual([
      'Saturday, 11 September 2027',
      'Ceremony at five o’clockJohn James Audubon Center,Audubon, Pennsylvania',
      'Garden cocktail attire',
      'Reception to follow',
    ])
    expect(screen.getByText('Kindly reply by 15 July 2027')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'RSVP' })).toHaveAttribute('href', '/w/md/rsvp')
  })

  it('uses the couple’s own invitation line when they have written one', () => {
    const custom = { ...wedding, invitation: { preface: 'Come celebrate with us' } }
    render(<BluebirdInvitation path='/w/md' weddingData={custom as never} />)

    expect(screen.getByText('Come celebrate with us')).toBeInTheDocument()
  })
})
