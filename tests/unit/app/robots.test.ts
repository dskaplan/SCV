import robots from '~/app/robots'

describe('robots route', () => {
  it('asks every crawler to stay off the whole site', () => {
    const value = robots()

    expect(value.rules).toEqual({ userAgent: '*', disallow: '/' })
    expect(value.sitemap).toBeUndefined()
  })
})
