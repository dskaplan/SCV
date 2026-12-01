import Image from 'next/image'
import Link from 'next/link'
import type { SaveTheDateSectionContent } from '~/server/domains/website-section/website-section.types'
import { BirdCall } from '~/templates/bluebird/components/bird-call'
import { Bluebirds } from '~/templates/bluebird/components/bluebirds'
import {
  cardStockStyle,
  Eyebrow,
  focusRing,
  linenGroundStyle,
  PLATES,
  palette,
  sans,
  script,
  serif,
  VENUE,
  WEDDING_DATE,
} from '~/templates/bluebird/components/primitives'
import type { TemplateSurfaceProps } from '~/templates/types'

const VENUE_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${VENUE.name}, ${VENUE.town}`)}`

type BluebirdSaveTheDateCardProps = {
  bride: string
  groom: string
  copy?: SaveTheDateSectionContent
  /** Present on a guest's own save the date (reached from their household link). */
  household?: {
    names: string[]
    updateHref: string
    updated: boolean
    labels: {
      updateDetails: string
      detailsUpdated: string
      /** Why we're asking: shown when the couple hasn't written their own footnote. */
      note: string
    }
  }
}

export function BluebirdSaveTheDateCard({
  bride,
  groom,
  copy,
  household,
}: Readonly<BluebirdSaveTheDateCardProps>) {
  const footnote = copy?.footnote ?? household?.labels.note ?? 'Formal invitation to follow.'

  return (
    <div className='relative flex w-full max-w-lg flex-col items-center gap-6'>
      {household?.updated ? (
        <p
          role='status'
          className={`${sans} flex items-center gap-2 text-base text-foreground tracking-wide`}
        >
          <span aria-hidden className='size-1.5 rounded-full bg-accent' />
          {household.labels.detailsUpdated}
        </p>
      ) : null}
      {/* The pressed sprig tucked behind the card, as on the home page. */}
      <Image
        src={`${PLATES}/home-sprig.png`}
        alt=''
        width={560}
        height={1110}
        // Pressed into the table: blended so the linen shows through, flat, with no shadow.
        style={{ mixBlendMode: 'multiply', opacity: 0.85 }}
        className='pointer-events-none absolute top-[14%] -right-10 z-0 h-auto w-28 rotate-[6deg] md:-right-24 md:w-40'
      />
      <article
        className='relative z-10 w-full -rotate-1 px-8 py-12 md:px-14 md:py-16'
        style={cardStockStyle}
      >
        <div className='flex flex-col items-center gap-6 text-center md:gap-8'>
          {/* The same birds as the home page, and they sing the same way; after a guest saves their details, they sing unprompted. */}
          <BirdCall
            className='block w-60 md:w-72'
            bird={<Bluebirds priority className='w-full' />}
            ringOffsetClassName='focus-visible:ring-offset-card'
            singOnArrival={household?.updated ?? false}
          />
          {/* The eyebrow belongs to the names; the date and place form one tight group below the rule. */}
          <div className='flex flex-col items-center gap-2 md:gap-3'>
            <Eyebrow>{copy?.eyebrow ?? 'Save the Date'}</Eyebrow>
            <h1 className={`${serif} text-balance text-[2.6rem] leading-[1.1] md:text-6xl`}>
              {bride && groom ? (
                <>
                  {bride} <span style={{ color: palette.rust }}>&amp;</span>
                  {'\u00a0'}
                  {groom}
                </>
              ) : (
                bride || groom
              )}
            </h1>
          </div>
          <div className='h-px w-16 bg-accent/60' />
          <div className='flex flex-col items-center gap-3'>
            <p
              className={`${sans} text-base uppercase tracking-[0.14em] md:text-lg md:tracking-[0.2em]`}
            >
              {/* Breaks only after "Saturday," on narrow phones. */}
              Saturday, {WEDDING_DATE.replaceAll(' ', '\u00a0')}
            </p>
            {/* The card's one pencilled line: the venue, as if jotted in by the couple. The date stays printed. */}
            <div className='flex flex-col items-center gap-1'>
              <p
                className={`${script} whitespace-nowrap text-[1.5rem] text-accent leading-tight md:text-[1.75rem]`}
              >
                {VENUE.name}
              </p>
              {/* The town quietly opens the venue in Google Maps; padding widens the tap area without moving the line. */}
              <a
                href={VENUE_MAP_URL}
                target='_blank'
                rel='noreferrer'
                className={`${sans} ${focusRing} -my-3 inline-block py-3 text-base text-muted-foreground transition-colors hover:text-foreground`}
              >
                {VENUE.town}
              </a>
            </div>
          </div>
          {copy?.message ? (
            <p className='max-w-md whitespace-pre-line text-pretty text-base text-muted-foreground leading-7'>
              {copy.message}
            </p>
          ) : null}
          {household ? (
            <div className='w-full border-[#A8B5A0]/60 border-y py-5'>
              <ul className={`${serif} space-y-1 text-balance text-xl leading-snug md:text-2xl`}>
                {household.names.map((name) => (
                  <li key={name} className='font-medium'>
                    {/* The ampersand stays with the second name. */}
                    {name.replaceAll(' & ', ' &\u00a0')}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <p
            className={`${serif} max-w-sm text-balance text-lg text-muted-foreground italic leading-relaxed`}
          >
            {footnote}
          </p>
          {household ? (
            <Link
              href={household.updateHref}
              className={`${sans} ${focusRing} inline-flex min-h-11 items-center border border-foreground px-8 text-[0.8125rem] text-foreground uppercase tracking-[0.24em] transition-colors hover:bg-foreground hover:text-background`}
            >
              {household.labels.updateDetails}
            </Link>
          ) : null}
        </div>
      </article>
    </div>
  )
}

export function BluebirdSaveTheDate({ weddingData }: Readonly<TemplateSurfaceProps>) {
  return (
    <main
      className='relative flex min-h-screen w-full items-center justify-center overflow-x-clip px-4 py-10 md:py-20'
      style={linenGroundStyle}
    >
      <BluebirdSaveTheDateCard
        bride={weddingData.brideFirstName ?? ''}
        groom={weddingData.groomFirstName ?? ''}
        copy={weddingData.saveTheDate}
      />
    </main>
  )
}
