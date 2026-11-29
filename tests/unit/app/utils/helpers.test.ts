import { formatDateStandard } from '~/app/utils/helpers'

describe('formatDateStandard', () => {
  it('should format a stored calendar date (UTC midnight) without shifting the day', () => {
    expect(formatDateStandard(new Date('2027-09-11T00:00:00.000Z'))).toBe('September 11, 2027')
  })
})
