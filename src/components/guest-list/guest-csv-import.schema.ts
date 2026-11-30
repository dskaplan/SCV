/**
 * Guest CSV Import - Schema, Types & Parsing
 *
 * Contains all data definitions for the CSV import feature so the dialog
 * component stays focused on UI orchestration only.
 */

import Papa from 'papaparse'
import { z } from 'zod'

import { UNNAMED_TAG_ALONG_NAME } from '~/lib/constants/guest'
import { RSVP_STATUS } from '~/lib/constants/rsvp'
import { optionalPhoneSchemaNotNull } from '~/lib/phone/phone-validator'
import type { CreateHouseholdSchemaInput } from '~/server/domains/household/household.validator'

// ---------------------------------------------------------------------------
// Schema
// ---------------------------------------------------------------------------

const CSV_AGE_GROUPS = ['ADULT', 'CHILD', 'TEEN', 'INFANT'] as const

const optionalString = z
  .string()
  .optional()
  .transform((v) => (v === '' ? undefined : v))

export const guestCsvRowSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: optionalString.pipe(z.string().email('Invalid email').optional()),
  phone: optionalString.pipe(optionalPhoneSchemaNotNull),
  ageGroup: z
    .string()
    .optional()
    .transform((v) => {
      const upper = (v ?? '').toUpperCase()
      return CSV_AGE_GROUPS.includes(upper as (typeof CSV_AGE_GROUPS)[number]) ? upper : 'ADULT'
    })
    .pipe(z.enum(CSV_AGE_GROUPS)),
  address1: optionalString,
  address2: optionalString,
  city: optionalString,
  state: optionalString,
  zipCode: optionalString,
  country: optionalString,
  notes: optionalString,
  // Rows sharing a household number are imported together; blank means a household of one
  household: optionalString.pipe(
    z
      .string()
      .trim()
      .regex(/^\d+$/, 'Household must be a whole number')
      .transform(Number)
      .optional()
  ),
  tag: optionalString.pipe(z.string().max(20, 'Tag must be 20 characters or less').optional()),
  plus1: z
    .enum(['', '0', '1'], { message: 'Plus1 must be 0 or 1' })
    .optional()
    .transform((v) => v === '1'),
})

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type GuestCsvRowInput = z.input<typeof guestCsvRowSchema>
export type GuestCsvRowOutput = z.output<typeof guestCsvRowSchema>

export type ParsedCsvRow = {
  rowNumber: number
  raw: GuestCsvRowInput
} & ({ valid: true; data: GuestCsvRowOutput } | { valid: false; errors: string[] })

// ---------------------------------------------------------------------------
// Template
// ---------------------------------------------------------------------------

const TEMPLATE_CSV =
  'Firstname,Lastname,Household,Tag,Plus1\nAl,Capone,5,DKFR,0\nBonny,Depaul,5,DKFR,0\nDanny,Wolf,,MLFA,1\n'

export function downloadGuestCsvTemplate() {
  const blob = new Blob([TEMPLATE_CSV], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'guest-import-template.csv'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 100)
}

// ---------------------------------------------------------------------------
// Parsing
// ---------------------------------------------------------------------------

const MAX_CSV_ROWS = 500

// Lets headers match in any case, e.g. "Firstname" or "PLUS1"
const HEADER_KEYS: Record<string, string> = Object.fromEntries(
  Object.keys(guestCsvRowSchema.shape).map((key) => [key.toLowerCase(), key])
)

export function parseCsvFile(file: File): Promise<ParsedCsvRow[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<GuestCsvRowInput>(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => HEADER_KEYS[header.trim().toLowerCase()] ?? header.trim(),
      complete: ({ data }) => {
        if (data.length > MAX_CSV_ROWS) {
          reject(new Error(`CSV exceeds the ${MAX_CSV_ROWS}-row limit (found ${data.length} rows)`))
          return
        }
        const rows = data.map((raw, index) => {
          const result = guestCsvRowSchema.safeParse(raw)
          if (result.success) {
            return { rowNumber: index + 2, raw, valid: true as const, data: result.data }
          }
          return {
            rowNumber: index + 2,
            raw,
            valid: false as const,
            errors: result.error.issues.map((i) => i.message),
          }
        })
        resolve(rows)
      },
      error: (err) => {
        reject(err)
      },
    })
  })
}

// ---------------------------------------------------------------------------
// Grouping rows into households
// ---------------------------------------------------------------------------

type BuildHouseholdsOptions = {
  invites: Record<string, string>
  /** Tag IDs keyed by lowercased tag name */
  tagIdsByName: Record<string, string>
}

/**
 * Rows with the same Household number become one household (first row is the
 * primary contact and supplies the address). Plus1 rows get an unnamed tag-along.
 */
export function buildHouseholdsFromCsvRows(
  rows: readonly GuestCsvRowOutput[],
  { invites, tagIdsByName }: BuildHouseholdsOptions
): CreateHouseholdSchemaInput[] {
  const groups = new Map<string, GuestCsvRowOutput[]>()
  rows.forEach((row, index) => {
    const key = row.household === undefined ? `row-${index}` : `household-${row.household}`
    groups.set(key, [...(groups.get(key) ?? []), row])
  })

  return [...groups.values()].map((members) => {
    const [primary] = members as [GuestCsvRowOutput, ...GuestCsvRowOutput[]]
    const guestParty = members.flatMap((row, index) => {
      const tagId = row.tag ? tagIdsByName[row.tag.toLowerCase()] : undefined
      const tagIds = tagId ? [tagId] : []
      const guest = {
        firstName: row.firstName,
        lastName: row.lastName,
        email: row.email,
        phone: row.phone,
        ageGroup: row.ageGroup,
        isPrimaryContact: index === 0,
        isTagAlong: false,
        tagIds,
        invites,
      }
      if (!row.plus1) return [guest]
      return [
        guest,
        {
          firstName: UNNAMED_TAG_ALONG_NAME,
          lastName: '',
          ageGroup: 'ADULT' as const,
          isPrimaryContact: false,
          isTagAlong: true,
          tagIds,
          invites,
        },
      ]
    })

    return {
      address1: primary.address1,
      address2: primary.address2,
      city: primary.city,
      state: primary.state,
      country: primary.country,
      zipCode: primary.zipCode,
      notes: primary.notes,
      guestParty,
    }
  })
}

// ---------------------------------------------------------------------------
// Which events imported guests are invited to
// ---------------------------------------------------------------------------

const WEDDING_EVENT_NAME = /wedding|ceremony/i

/** Defaults the import to the wedding event, or the first event if none is named for it */
export function defaultImportEventIds(
  events: ReadonlyArray<{ id: string; name: string }>
): string[] {
  const event = events.find((e) => WEDDING_EVENT_NAME.test(e.name)) ?? events[0]
  return event ? [event.id] : []
}

export function buildImportInvites(
  events: ReadonlyArray<{ id: string }>,
  invitedEventIds: readonly string[]
): Record<string, string> {
  return Object.fromEntries(
    events.map((e) => [
      e.id,
      invitedEventIds.includes(e.id) ? RSVP_STATUS.INVITED : RSVP_STATUS.NOT_INVITED,
    ])
  )
}
