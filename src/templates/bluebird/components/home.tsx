import Link from 'next/link'
import {
  Eyebrow,
  Monogram,
  Phoebe,
  palette,
  sans,
  serif,
  venueLines,
} from '~/templates/bluebird/components/primitives'
import type { TemplateSurfaceProps } from '~/templates/types'
import { orderedEvents } from '~/templates/voyage/site'

/** "17:00" → "5:00 pm"; anything unparseable is shown as typed. */
export function formatTime(time: string) {
  const match = /^(\d{1,2}):(\d{2})/.exec(time)
  if (!match) return time
  const hours = Number(match[1])
  return `${hours % 12 || 12}:${match[2]} ${hours < 12 ? 'am' : 'pm'}`
}

/** Calendar dates are stored at UTC midnight; format in UTC so they don't shift. */
const eventDay = (date: Date) =>
  new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date)

export function BluebirdHome({ weddingData, path, introText }: Readonly<TemplateSurfaceProps>) {
  const bride = weddingData.brideFirstName ?? ''
  const groom = weddingData.groomFirstName ?? ''
  const dateLabel = weddingData.date.standardFormat
  const year = weddingData.date.numberFormat?.slice(-4)
  const rsvpHref = weddingData.website.isRsvpEnabled ? `${path}/rsvp` : undefined
  const events = orderedEvents(weddingData.events)
  // Only label each event's day when the celebration spans more than one.
  const multiDay = new Set(events.map((e) => e.date?.getTime())).size > 1

  return (
    <div className='min-h-screen'>
      <header className='flex flex-col items-center gap-1 px-4 pt-8 md:pt-10'>
        <Phoebe className='h-auto w-36 md:w-44' />
        <Monogram initials={[bride[0] ?? '', groom[0] ?? '']} className='text-xl' />
      </header>

      <section className='mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-12 text-center md:py-20'>
        <Eyebrow>{venueLines}</Eyebrow>
        <h1 className={`${serif} font-light text-5xl leading-tight md:text-7xl`}>
          {bride} <span style={{ color: palette.rust }}>&amp;</span> {groom}
        </h1>
        {dateLabel ? (
          <p className={`${sans} text-sm uppercase tracking-[0.25em] md:text-base`}>{dateLabel}</p>
        ) : null}
        {introText ? (
          <p className='max-w-xl text-muted-foreground text-sm leading-7 md:text-base'>
            {introText}
          </p>
        ) : null}
        {rsvpHref ? (
          <Link
            href={rsvpHref}
            className={`${sans} mt-2 inline-flex min-h-11 items-center bg-primary px-8 text-primary-foreground text-xs uppercase tracking-[0.3em] transition-opacity hover:opacity-85`}
          >
            RSVP
          </Link>
        ) : null}
      </section>

      <section className='mx-auto grid max-w-4xl gap-8 border-border border-t px-4 py-12 md:grid-cols-2 md:gap-12 md:py-16'>
        <div className='self-start border border-foreground bg-card px-6 py-6 md:px-8'>
          <p className={`${sans} text-xs uppercase tracking-[0.3em]`}>Specimen No. 1</p>
          <p className={`${serif} mt-3 text-3xl md:text-4xl`}>
            {bride} &amp; {groom}
          </p>
          <p className={`${serif} mt-1 text-lg text-muted-foreground italic`}>Sayornis phoebe</p>
          <hr className='my-4 border-muted-foreground/40' />
          <p className={`${sans} text-xs uppercase tracking-[0.3em]`}>
            Mill Grove{year ? ` · ${year}` : ''}
          </p>
        </div>
        <div className='space-y-3'>
          <Eyebrow>The motif</Eyebrow>
          <p className='text-sm leading-7 md:text-base'>
            <span className='font-medium'>The Eastern Phoebe.</span>
            {
              ' Audubon is credited with America’s first bird banding, on phoebes nesting at Mill Grove, to see whether they would come back. A small bird about returning home.'
            }
          </p>
        </div>
      </section>

      {events.length > 0 ? (
        <section className='mx-auto max-w-4xl border-border border-t px-4 py-12 md:py-16'>
          <div className='mb-6 text-center md:mb-8'>
            <Eyebrow>The day</Eyebrow>
          </div>
          <ol className='divide-y divide-border'>
            {events.map((event) => (
              <li key={event.id} className='grid gap-1 py-5 md:grid-cols-[8rem_1fr] md:gap-6'>
                <p className={`${sans} text-accent text-sm uppercase tracking-[0.2em]`}>
                  {event.startTime ? formatTime(event.startTime) : ''}
                </p>
                <div>
                  <h3 className={`${serif} text-2xl md:text-3xl`}>{event.name}</h3>
                  <p className='text-muted-foreground text-sm md:text-base'>
                    {[
                      multiDay && event.date ? eventDay(event.date) : null,
                      event.venue,
                      event.attire,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <footer className='flex flex-col items-center gap-3 border-border border-t px-4 py-10'>
        <div className='flex size-28 flex-col items-center justify-center rounded-full border border-foreground'>
          <p className={`${serif} flex items-center gap-2 text-3xl`}>
            {bride[0]}
            <span className='h-7 w-px' style={{ backgroundColor: palette.sage }} />
            {groom[0]}
          </p>
          {year ? <p className={`${sans} text-[0.6rem] tracking-[0.3em]`}>{year}</p> : null}
        </div>
      </footer>
    </div>
  )
}

export const BluebirdHomeMobile = BluebirdHome
