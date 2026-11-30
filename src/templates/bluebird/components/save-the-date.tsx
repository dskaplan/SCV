import Link from 'next/link'
import type { CSSProperties } from 'react'
import type { SaveTheDateSectionContent } from '~/server/domains/website-section/website-section.types'
import {
  Eyebrow,
  Phoebe,
  palette,
  sans,
  serif,
  venueLines,
} from '~/templates/bluebird/components/primitives'
import type { TemplateSurfaceProps } from '~/templates/types'

const svg = (markup: string) => `url("data:image/svg+xml,${encodeURIComponent(markup)}")`

/** Linen-finish stock: a fine woven crosshatch pressed into the card. */
const linenFinish = svg(
  `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='w'><feTurbulence type='fractalNoise' baseFrequency='0.03 1.1' numOctaves='2' seed='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.14 0 0 0 0 0.19 0 0 0 0 0.23 0 0 0 0.04 0'/></filter><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='1.1 0.03' numOctaves='2' seed='8' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.14 0 0 0 0 0.19 0 0 0 0 0.23 0 0 0 0.04 0'/></filter><rect width='100%' height='100%' filter='url(#w)'/><rect width='100%' height='100%' filter='url(#f)'/></svg>`
)

// A thick card resting on paper: a crisp contact edge plus a soft, wide shadow.
const cardStyle: CSSProperties = {
  backgroundImage: linenFinish,
  boxShadow:
    '0 0 0 1px rgba(35,48,59,0.04), 0 1px 1px rgba(35,48,59,0.08), 0 3px 6px -2px rgba(35,48,59,0.06), 0 24px 48px -16px rgba(35,48,59,0.16)',
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card'

type BluebirdSaveTheDateCardProps = {
  bride: string
  groom: string
  dateLabel?: string | null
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
  dateLabel,
  copy,
  websiteHref,
  websiteLabel = 'Visit our website',
  household,
}: Readonly<BluebirdSaveTheDateCardProps>) {
  const footnote = copy?.footnote ?? household?.labels.note ?? 'Formal invitation to follow.'

  return (
    <div className='flex w-full max-w-lg flex-col items-center gap-6'>
      {household?.updated ? (
        <p
          role='status'
          className={`${sans} flex items-center gap-2 text-foreground text-xs tracking-wide`}
        >
          <span aria-hidden className='size-1.5 rounded-full bg-accent' />
          {household.labels.detailsUpdated}
        </p>
      ) : null}
      <article className='w-full bg-card px-8 py-12 md:px-14 md:py-16' style={cardStyle}>
        <div className='flex flex-col items-center gap-5 text-center md:gap-6'>
          <Phoebe className='h-auto w-28 md:w-36' />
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
          <p className={`${sans} text-sm uppercase tracking-[0.25em] md:text-base`}>
            {dateLabel ?? 'Date to be announced'}
          </p>
          <p className={`${sans} text-muted-foreground text-xs uppercase tracking-[0.3em]`}>
            {venueLines}
          </p>
          {copy?.message ? (
            <p className='max-w-md whitespace-pre-line text-muted-foreground text-sm leading-7 md:text-base'>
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
    <main className='flex min-h-screen w-full items-center justify-center px-4 py-10 md:py-20'>
      <BluebirdSaveTheDateCard
        bride={weddingData.brideFirstName ?? ''}
        groom={weddingData.groomFirstName ?? ''}
        dateLabel={weddingData.date?.standardFormat}
        copy={weddingData.saveTheDate}
        websiteHref={path || '/'}
      />
    </main>
  )
}
