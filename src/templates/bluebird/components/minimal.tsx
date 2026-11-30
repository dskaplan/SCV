import Link from 'next/link'
import { focusRing, Phoebe, sans, serif } from '~/templates/bluebird/components/primitives'
import type { TemplateMinimalProps } from '~/templates/types'

export function BluebirdMinimal({
  coupleNames,
  isRsvpEnabled,
  path,
}: Readonly<TemplateMinimalProps>) {
  return (
    <main className='flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center'>
      <Phoebe className='h-auto w-36' />
      <h1 className={`${serif} font-light text-5xl md:text-6xl`}>{coupleNames}</h1>
      {isRsvpEnabled ? (
        <Link
          href={`${path}/rsvp`}
          className={`${sans} ${focusRing} inline-flex min-h-11 items-center bg-primary px-8 text-primary-foreground text-xs uppercase tracking-[0.3em] transition-opacity hover:opacity-85`}
        >
          RSVP
        </Link>
      ) : null}
    </main>
  )
}
