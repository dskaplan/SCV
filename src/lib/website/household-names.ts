import { UNNAMED_TAG_ALONG_NAME } from '~/lib/constants/guest'

type HouseholdGuest = { firstName: string; lastName: string; isTagAlong?: boolean | null }

const fullName = (guest: HouseholdGuest) =>
  [guest.firstName, guest.lastName]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(' ')

/** A plus-one keeps the placeholder name until someone gives them a real one. */
const hasPlaceholderName = (guest: HouseholdGuest) =>
  fullName(guest).toLowerCase() === UNNAMED_TAG_ALONG_NAME.toLowerCase()

/** The placeholder name counts even when the couple forgot to mark a tag-along. */
const isPlusOne = (guest: HouseholdGuest) => guest.isTagAlong === true || hasPlaceholderName(guest)

const plusOneName = (guest: HouseholdGuest) =>
  hasPlaceholderName(guest) ? 'Guest' : fullName(guest) || 'Guest'

/**
 * The names a household's save the date shows, one line each: the invited
 * guests, with any plus-ones attached to the last as "& Guest" (or their name).
 */
export function householdNameLines(guests: readonly HouseholdGuest[]): string[] {
  const invited = guests.filter((guest) => !isPlusOne(guest)).map(fullName)
  const plusOnes = guests.filter(isPlusOne).map(plusOneName)
  if (plusOnes.length === 0 || invited.length === 0) return invited
  const last = invited[invited.length - 1]
  return [...invited.slice(0, -1), [last, ...plusOnes].join(' & ')]
}
