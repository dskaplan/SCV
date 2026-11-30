import { fireEvent, render, screen } from '@testing-library/react'

import { PhoebeCall } from '~/templates/bluebird/components/phoebe-call'

describe('Bluebird phoebe call', () => {
  it('stays quiet until a guest says hello', () => {
    render(<PhoebeCall />)

    expect(screen.getByRole('button', { name: /say hello to the phoebe/i })).toBeInTheDocument()
    expect(screen.queryByText('fee-bee')).not.toBeInTheDocument()
  })

  it('calls its own name when tapped', () => {
    render(<PhoebeCall />)

    fireEvent.click(screen.getByRole('button', { name: /say hello to the phoebe/i }))

    expect(screen.getByRole('status')).toHaveTextContent('fee-bee')
  })
})
