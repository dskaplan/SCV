import Image from 'next/image'
import Link from 'next/link'
import type { SaveTheDateSectionContent } from '~/server/domains/website-section/website-section.types'
import {
  cardStockStyle,
  Eyebrow,
  focusRing,
  linenGroundStyle,
  PLATES,
  palette,
  sans,
  serif,
  venueLines,
  WEDDING_DATE,
} from '~/templates/bluebird/components/primitives'
import type { TemplateSurfaceProps } from '~/templates/types'

type BluebirdSaveTheDateCardProps = {
  bride: string
  groom: string
  copy?: SaveTheDateSectionContent
  websiteHref: string
  websiteLabel?: string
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
  websiteHref,
  websiteLabel = 'Visit our website',
  household,
}: Readonly<BluebirdSaveTheDateCardProps>) {
  const footnote = copy?.footnote ?? household?.labels.note ?? 'Formal invitation to follow.'

  return (
    <div className='relative flex w-full max-w-lg flex-col items-center gap-6'>
      {household?.updated ? (
        <p
          role='status'
          className={`${sans} flex items-center gap-2 text-foreground text-sm tracking-wide`}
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
        className='pointer-events-none absolute top-[14%] -right-10 z-0 h-auto w-28 rotate-[6deg] md:-right-24 md:w-40'
      />
      <article
        className='relative z-10 w-full -rotate-1 px-8 py-12 md:px-14 md:py-16'
        style={cardStockStyle}
      >
        <div className='flex flex-col items-center gap-5 text-center md:gap-6'>
          <Image
            src={`${PLATES}/home-phoebe.png`}
            alt='An Eastern Phoebe perched on a branch'
            width={980}
            height={703}
            priority
            className='h-auto w-44 md:w-56'
          />
          <Eyebrow>{copy?.eyebrow ?? 'Save the Date'}</Eyebrow>
          <h1
            className={`${serif} text-balance font-light text-[2.6rem] leading-[1.1] md:text-6xl`}
          >
            {bride && groom ? (
              <>
                {bride} <span style={{ color: palette.rust }}>&amp;</span> {groom}
              </>
            ) : (
              bride || groom
            )}
          </h1>
          <div className='h-px w-16 bg-accent/60' />
          <p
            className={`${sans} text-base uppercase tracking-[0.2em] md:text-lg md:tracking-[0.25em]`}
          >
            {/* Breaks only after "Saturday," on narrow phones. */}
            Saturday, {WEDDING_DATE.replaceAll(' ', '\u00a0')}
          </p>
          <p
            className={`${sans} text-muted-foreground text-sm uppercase tracking-[0.12em] md:tracking-[0.25em]`}
          >
            {venueLines}
          </p>
          {copy?.message ? (
            <p className='max-w-md whitespace-pre-line text-base text-muted-foreground leading-7'>
              {copy.message}
            </p>
          ) : null}
          {household ? (
            <div className='w-full border-[#A8B5A0]/60 border-y py-5'>
              <ul className={`${serif} space-y-1 text-xl`}>
                {household.names.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <p className={`${serif} max-w-sm text-lg text-muted-foreground italic leading-snug`}>
            {footnote}
          </p>
          {household ? (
            <Link
              href={household.updateHref}
              className={`${sans} ${focusRing} inline-flex min-h-11 items-center border border-foreground px-8 text-foreground text-xs uppercase tracking-[0.3em] transition-colors hover:bg-foreground hover:text-background`}
            >
              {household.labels.updateDetails}
            </Link>
          ) : null}
          <Link
            href={websiteHref}
            className={`${sans} ${focusRing} inline-flex min-h-11 items-center px-3 text-muted-foreground text-xs uppercase tracking-[0.3em] underline-offset-4 hover:text-foreground hover:underline`}
          >
            {websiteLabel}
          </Link>
        </div>
      </article>
    </div>
  )
}

export function BluebirdSaveTheDate({ weddingData, path }: Readonly<TemplateSurfaceProps>) {
  return (
    <main
      className='flex min-h-screen w-full items-center justify-center overflow-x-clip px-4 py-10 md:py-20'
      style={linenGroundStyle}
    >
      <BluebirdSaveTheDateCard
        bride={weddingData.brideFirstName ?? ''}
        groom={weddingData.groomFirstName ?? ''}
        copy={weddingData.saveTheDate}
        websiteHref={path || '/'}
      />
    </main>
  )
}
