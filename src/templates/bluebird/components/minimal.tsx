import Link from 'next/link'
import { Bluebirds } from '~/templates/bluebird/components/bluebirds'
import { focusRing, sans, serif } from '~/templates/bluebird/components/primitives'
import type { TemplateMinimalProps } from '~/templates/types'

export function BluebirdMinimal({
  coupleNames,
  isRsvpEnabled,
  path,
}: Readonly<TemplateMinimalProps>) {
  return (
    <main className='flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center'>
      <Bluebirds priority className='w-56' />
      <h1 className={`${serif} text-balance text-5xl md:text-6xl`}>{coupleNames}</h1>
      {isRsvpEnabled ? (
        <Link
          href={`${path}/rsvp`}
          className={`${sans} ${focusRing} inline-flex min-h-11 items-center bg-primary px-8 text-[0.8125rem] text-primary-foreground uppercase tracking-[0.24em] transition-opacity hover:opacity-85`}
        >
          RSVP
        </Link>
      ) : null}
    </main>
  )
}
