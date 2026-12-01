import { render, screen } from '@testing-library/react'
import WebsiteNotFound from '~/app/w/[websiteSubUrl]/not-found'

describe('wedding website not-found page', () => {
  it('stays in the website style with a way back home', () => {
    render(<WebsiteNotFound />)

    expect(screen.getByRole('img', { name: /eastern bluebirds/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/couldn.t find that page/i)
    expect(screen.getByRole('link', { name: /back to the website/i })).toHaveAttribute('href', '/')
  })
})
