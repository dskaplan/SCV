'use client'

import { type ReactNode, useState } from 'react'
import { Bluebirds } from '~/templates/bluebird/components/bluebirds'
import { script } from '~/templates/bluebird/components/primitives'

type BirdCallProps = {
  className?: string
  /** The drawing to show; the couple's bluebirds by default. */
  bird?: ReactNode
  /** Ring offset colour: the page paper by default, card stock when the birds sit on a card. */
  ringOffsetClassName?: string
  /** Sing once, unprompted, a beat after the page appears: the birds' thank-you. */
  singOnArrival?: boolean
}

/** Tap the bluebirds and they sing the Eastern Bluebird's song, pencilled above them. */
export function BirdCall({
  className = '',
  bird,
  ringOffsetClassName = 'focus-visible:ring-offset-background',
  singOnArrival = false,
}: Readonly<BirdCallProps>) {
  const [calls, setCalls] = useState(singOnArrival ? 1 : 0)
  const isArrivalCall = singOnArrival && calls === 1

  return (
    <button
      type='button'
      aria-label='Say hello to the bluebirds'
      onClick={() => setCalls((count) => count + 1)}
      className={`relative cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 ${ringOffsetClassName} ${className}`}
    >
      {bird ?? <Bluebirds className='w-full' decorative />}
      <span
        role='status'
        className={`${script} pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-2xl text-accent`}
      >
        {/* Re-keyed per call so the song replays on every tap. */}
        {calls > 0 ? (
          <span
            key={calls}
            className={`bird-call block ${isArrivalCall ? 'bird-call-arrival' : ''}`}
          >
            tur-a-lee
          </span>
        ) : null}
      </span>
    </button>
  )
}
