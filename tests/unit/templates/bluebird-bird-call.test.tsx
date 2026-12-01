import { fireEvent, render, screen } from '@testing-library/react'

import { BirdCall } from '~/templates/bluebird/components/bird-call'

describe('Bluebird bird call', () => {
  it('stays quiet until a guest says hello', () => {
    render(<BirdCall />)

    expect(screen.getByRole('button', { name: /say hello to the bluebirds/i })).toBeInTheDocument()
    expect(screen.queryByText('tur-a-lee')).not.toBeInTheDocument()
  })

  it('sings the Eastern Bluebird’s song when tapped', () => {
    render(<BirdCall />)

    fireEvent.click(screen.getByRole('button', { name: /say hello to the bluebirds/i }))

    expect(screen.getByRole('status')).toHaveTextContent('tur-a-lee')
  })

  it('can sing once on arrival', () => {
    render(<BirdCall singOnArrival />)

    expect(screen.getByRole('status')).toHaveTextContent('tur-a-lee')
  })
})
