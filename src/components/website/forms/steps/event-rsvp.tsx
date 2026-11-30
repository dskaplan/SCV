'use client'

import { useTranslations } from 'next-intl'
import { useMemo, useState } from 'react'
import { AiOutlineCalendar } from 'react-icons/ai'
import { IoIosCheckmarkCircleOutline } from 'react-icons/io'
import { formatDateStandard } from '~/app/utils/helpers'
import type { Event, Guest, RsvpFormResponse, StepFormProps } from '~/app/utils/shared-types'
import {
  type TagAlongName,
  useRsvpForm,
  useUpdateRsvpForm,
} from '~/components/contexts/rsvp-form-context'
import { upsertRsvpResponses } from '~/components/website/forms/rsvp-state'
import { UNNAMED_TAG_ALONG_NAME } from '~/lib/constants/guest'

interface EventRsvpFormProps extends StepFormProps {
  event: Event
  invitedGuests: Guest[]
}

export default function EventRsvpForm({
  goNext,
  goBack,
  event,
  invitedGuests,
}: EventRsvpFormProps) {
  const tCommon = useTranslations('common')
  const rsvpFormData = useRsvpForm()
  const updateRsvpForm = useUpdateRsvpForm()
  const existingResponsesForEvent = useMemo(() => {
    return rsvpFormData.rsvpResponses.filter((response) => response.eventId === event.id)
  }, [rsvpFormData.rsvpResponses, event.id])
  const [rsvpResponsesByGuestId, setRsvpResponsesByGuestId] = useState<
    Record<number, RsvpFormResponse>
  >(() => {
    return existingResponsesForEvent.reduce<Record<number, RsvpFormResponse>>((acc, response) => {
      acc[response.guestId] = response
      return acc
    }, {})
  })
  const [tagAlongNames, setTagAlongNames] = useState<Record<number, TagAlongName>>(() =>
    Object.fromEntries(
      invitedGuests
        .filter((guest) => guest.isTagAlong)
        .map((guest) => [
          guest.id,
          rsvpFormData.tagAlongNames?.[guest.id] ??
            (guest.firstName === UNNAMED_TAG_ALONG_NAME
              ? { firstName: '', lastName: '' }
              : { firstName: guest.firstName, lastName: guest.lastName }),
        ])
    )
  )
  const eventResponses = invitedGuests
    .map((guest) => rsvpResponsesByGuestId[guest.id])
    .filter((response): response is RsvpFormResponse => response !== undefined)
  const isAttendingPlusOne = (guest: Guest) =>
    guest.isTagAlong && rsvpResponsesByGuestId[guest.id]?.rsvp === 'Attending'
  const attendingPlusOnes = invitedGuests.filter(isAttendingPlusOne)
  const hasNamedAttendingPlusOnes = attendingPlusOnes.every(
    (guest) => (tagAlongNames[guest.id]?.firstName.trim() ?? '') !== ''
  )
  const hasAnsweredAllGuests =
    eventResponses.length === invitedGuests.length && hasNamedAttendingPlusOnes

  return (
    <div className='flex flex-col gap-5'>
      <h2 className='text-2xl tracking-widest'>{event.name}</h2>
      {!!event.date && (
        <div className='flex gap-2'>
          <AiOutlineCalendar size={20} />
          <span>
            {formatDateStandard(event.date)}
            {event.startTime && ` at ${event.startTime}`}
          </span>
        </div>
      )}
      <ul>
        {invitedGuests.map((guest) => {
          return (
            <li key={guest.id} className='mb-3'>
              <div className='flex items-center justify-between'>
                <span>
                  {guest.firstName} {guest.lastName}
                </span>
                <RsvpSelection
                  eventId={event.id}
                  guestId={guest.id}
                  guestName={`${guest.firstName} ${guest.lastName}`}
                  response={rsvpResponsesByGuestId[guest.id]}
                  onSelect={(response) => {
                    setRsvpResponsesByGuestId((prev) => ({
                      ...prev,
                      [response.guestId]: response,
                    }))
                  }}
                />
              </div>
              {isAttendingPlusOne(guest) && (
                <PlusOneNameFields
                  guestId={guest.id}
                  name={tagAlongNames[guest.id] ?? { firstName: '', lastName: '' }}
                  onChange={(name) => setTagAlongNames((prev) => ({ ...prev, [guest.id]: name }))}
                />
              )}
            </li>
          )
        })}
      </ul>
      <button
        className={`mt-3 py-3 text-white text-xl tracking-wide ${!hasAnsweredAllGuests ? 'cursor-not-allowed bg-stone-400' : 'bg-stone-700'}`}
        disabled={!hasAnsweredAllGuests}
        type='button'
        onClick={() => {
          updateRsvpForm({
            rsvpResponses: upsertRsvpResponses(rsvpFormData.rsvpResponses, eventResponses),
            tagAlongNames: {
              ...rsvpFormData.tagAlongNames,
              ...Object.fromEntries(
                attendingPlusOnes.flatMap((guest) => {
                  const name = tagAlongNames[guest.id]
                  return name
                    ? [
                        [
                          guest.id,
                          { firstName: name.firstName.trim(), lastName: name.lastName.trim() },
                        ],
                      ]
                    : []
                })
              ),
            },
          })
          goNext?.()
        }}
      >
        {tCommon('continue')}
      </button>
      <button
        className={`mt-3 bg-gray-700 py-3 text-white text-xl tracking-wide`}
        type='submit'
        onClick={() => goBack?.()}
      >
        {tCommon('back')}
      </button>
    </div>
  )
}

type PlusOneNameFieldsProps = {
  guestId: number
  name: TagAlongName
  onChange: (name: TagAlongName) => void
}

function PlusOneNameFields({ guestId, name, onChange }: Readonly<PlusOneNameFieldsProps>) {
  const t = useTranslations('rsvp')
  const inputClassName =
    'w-full border border-gray-400 bg-white p-3 text-black placeholder:text-gray-500'

  return (
    <div className='mt-3 grid gap-3 md:grid-cols-2'>
      <label className='flex flex-col gap-1 text-sm'>
        {t('plusOneFirstName')}
        <input
          className={inputClassName}
          value={name.firstName}
          maxLength={100}
          autoComplete='off'
          name={`plus-one-${guestId}-first-name`}
          onChange={(e) => onChange({ ...name, firstName: e.target.value })}
        />
      </label>
      <label className='flex flex-col gap-1 text-sm'>
        {t('plusOneLastName')}
        <input
          className={inputClassName}
          value={name.lastName}
          maxLength={100}
          autoComplete='off'
          name={`plus-one-${guestId}-last-name`}
          onChange={(e) => onChange({ ...name, lastName: e.target.value })}
        />
      </label>
    </div>
  )
}

type RsvpSelectionProps = {
  eventId: string
  guestId: number
  guestName: string
  response?: RsvpFormResponse
  onSelect: (response: RsvpFormResponse) => void
}

function RsvpSelection({ eventId, guestId, guestName, response, onSelect }: RsvpSelectionProps) {
  const t = useTranslations('rsvp')
  const selectedRsvp = response?.rsvp

  const handleOnSelect = (selection: 'Attending' | 'Declined') => {
    onSelect({
      eventId,
      guestId,
      guestName,
      rsvp: selection,
    })
  }

  return (
    <div className='flex gap-3'>
      <button
        type='button'
        className={`flex w-32 cursor-pointer items-center justify-center gap-1 border border-stone-400 py-2 ${selectedRsvp === 'Attending' ? 'bg-stone-700 text-white' : 'text-stone-400'}`}
        onClick={() => handleOnSelect('Attending')}
      >
        {selectedRsvp === 'Attending' && <IoIosCheckmarkCircleOutline size={20} />}
        {selectedRsvp === 'Attending' ? t('accepted') : t('accept')}
      </button>
      <button
        type='button'
        className={`flex w-32 cursor-pointer items-center justify-center gap-1 border border-stone-400 py-2 ${selectedRsvp === 'Declined' ? 'bg-stone-700 text-white' : 'text-stone-400'}`}
        onClick={() => handleOnSelect('Declined')}
      >
        {selectedRsvp === 'Declined' && <IoIosCheckmarkCircleOutline size={20} />}
        {selectedRsvp === 'Declined' ? t('declined') : t('decline')}
      </button>
    </div>
  )
}
