import { UNNAMED_TAG_ALONG_NAME } from '~/lib/constants/guest'
import { householdInviteService } from '~/server/application/household-invite'

/** Personalised greeting details for a recognised, invited household. */
export type InvitedHousehold = {
  /** First names of the household's guests, in invite order. */
  guestFirstNames: string[]
  /** Ready-to-render greeting, e.g. "Alice & Bob" or "Alice, Bob & Carol". */
  greeting: string
}

/**
 * Join first names into a friendly greeting:
 *  - ["Alice"]                  -> "Alice"
 *  - ["Alice", "Bob"]           -> "Alice & Bob"
 *  - ["Alice", "Bob", "Carol"]  -> "Alice, Bob & Carol"
 */
export const formatHouseholdGreeting = (firstNames: string[]): string => {
  if (firstNames.length <= 1) return firstNames[0] ?? ''
  const head = firstNames.slice(0, -1)
  const tail = firstNames[firstNames.length - 1]
  return `${head.join(', ')} & ${tail}`
}

/** An unnamed plus-one is greeted as "Guest", as the save the date names them. */
const greetingName = (guest: { firstName: string; isTagAlong?: boolean | null }) => {
  const firstName = guest.firstName.trim()
  const unnamed = firstName === '' || firstName === UNNAMED_TAG_ALONG_NAME
  return guest.isTagAlong === true && unnamed ? 'Guest' : firstName
}

/**
 * Resolve the household behind a guest's invite token so their wedding website
 * can greet them by name. Returns null when there is no token, the token is
 * invalid/expired, or it does not belong to this website's wedding.
 */
export async function resolveInvitedHousehold(
  websiteSubUrl: string,
  inviteToken: string | undefined
): Promise<InvitedHousehold | null> {
  if (!inviteToken) return null

  const inviteData = await householdInviteService.getInviteData(websiteSubUrl, inviteToken)
  if (!inviteData) return null

  const guestFirstNames = inviteData.guests
    .map((guest) => greetingName(guest))
    .filter((firstName) => firstName.length > 0)

  if (guestFirstNames.length === 0) return null

  return {
    guestFirstNames,
    greeting: formatHouseholdGreeting(guestFirstNames),
  }
}
