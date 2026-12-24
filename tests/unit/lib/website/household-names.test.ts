import { UNNAMED_TAG_ALONG_NAME } from '~/lib/constants/guest'
import { householdNameLines } from '~/lib/website/household-names'

const ada = { firstName: 'Ada', lastName: 'Lovelace', isTagAlong: false }
const charles = { firstName: 'Charles', lastName: 'Babbage', isTagAlong: false }
const unnamedPlusOne = { firstName: UNNAMED_TAG_ALONG_NAME, lastName: '', isTagAlong: true }

describe('householdNameLines', () => {
  it('lists each invited guest on their own line', () => {
    expect(householdNameLines([ada, charles])).toEqual(['Ada Lovelace', 'Charles Babbage'])
  })

  it('adds "& Guest" after the invited guest when the plus-one has no name yet', () => {
    expect(householdNameLines([ada, unnamedPlusOne])).toEqual(['Ada Lovelace & Guest'])
  })

  it('attaches "& Guest" to the last invited guest when two are invited', () => {
    expect(householdNameLines([ada, charles, unnamedPlusOne])).toEqual([
      'Ada Lovelace',
      'Charles Babbage & Guest',
    ])
  })

  it('uses the plus-one’s real name once they have one', () => {
    const grace = { firstName: 'Grace', lastName: 'Hopper', isTagAlong: true }
    expect(householdNameLines([ada, grace])).toEqual(['Ada Lovelace & Grace Hopper'])
  })

  it.each([
    { firstName: 'Plus', lastName: 'One' },
    { firstName: 'Plus one', lastName: '' },
  ])('shows "& Guest" for "$firstName $lastName" not marked as a tag-along', (name) => {
    expect(householdNameLines([ada, { ...name, isTagAlong: false }])).toEqual([
      'Ada Lovelace & Guest',
    ])
  })

  it('treats a blank plus-one as an unnamed guest', () => {
    const blank = { firstName: '', lastName: '', isTagAlong: true }
    expect(householdNameLines([ada, blank])).toEqual(['Ada Lovelace & Guest'])
  })
})
