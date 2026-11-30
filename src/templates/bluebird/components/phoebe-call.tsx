'use client'

import { type ReactNode, useState } from 'react'
import { Phoebe, script } from '~/templates/bluebird/components/primitives'

type PhoebeCallProps = {
  className?: string
  /** Another drawing of the bird (the home page's engraving); defaults to the brand phoebe, whose tail pumps. */
  bird?: ReactNode
  /** Ring offset colour: the page paper by default, card stock when the bird sits on a card. */
  ringOffsetClassName?: string
  /** Where "fee-bee" appears: beside the beak, which is on the left of the brand drawing. */
  callClassName?: string
}

/**
 * The phoebe behaves like a real one: the brand drawing pumps its tail once as the
 * page settles, and when a guest taps the bird, it calls its own name.
 */
export function PhoebeCall({
  className = '',
  bird,
  ringOffsetClassName = 'focus-visible:ring-offset-background',
  callClassName = 'top-[8%] left-[24%] -translate-x-full pr-1',
}: Readonly<PhoebeCallProps>) {
  const [calls, setCalls] = useState(0)

  return (
    <button
      type='button'
      aria-label='Say hello to the phoebe'
      onClick={() => setCalls((count) => count + 1)}
      className={`relative cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 ${ringOffsetClassName} ${className}`}
    >
      {/* Re-keyed per call so the tail pump replays on every tap. */}
      <span key={calls} className={`block ${calls === 0 ? 'phoebe-arrive' : 'phoebe-pump'}`}>
        {bird ?? <Phoebe className='h-auto w-full' decorative />}
      </span>
      <span
        role='status'
        className={`${script} pointer-events-none absolute whitespace-nowrap text-2xl text-accent ${callClassName}`}
      >
        {calls > 0 ? (
          <span key={calls} className='phoebe-call block'>
            fee-bee
          </span>
        ) : null}
      </span>
    </button>
  )
}
