import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { BirdCall } from '~/templates/bluebird/components/bird-call'
import {
  cardStockStyle,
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
import { sectionOf } from '~/templates/voyage/site'

/** Sizes are the approved comp's pixel values at 1024px wide, with floors for phones. */
const size = (floor: number, compPx: number) => `max(${floor}px, ${(compPx / 10.24).toFixed(3)}cqw)`

const capsStyle = (floor: number, compPx: number): CSSProperties => ({
  fontSize: size(floor, compPx),
  letterSpacing: 'var(--hp-track)',
})

export function BluebirdHome({ weddingData, path, introText }: Readonly<TemplateSurfaceProps>) {
  const bride = weddingData.brideFirstName ?? ''
  const groom = weddingData.groomFirstName ?? ''
  const rsvpHref = weddingData.website.isRsvpEnabled ? `${path}/rsvp` : undefined
  const faq = sectionOf(weddingData.sections, 'FAQ')?.content

  return (
    <main className='min-h-screen overflow-x-clip text-foreground' style={linenGroundStyle}>
      <div className='hp-suite'>
        <section
          aria-label='Welcome'
          className='hp-card hp-welcome text-center'
          style={cardStockStyle}
        >
          <BirdCall
            className='mx-auto block w-[86%] md:w-[80%]'
            ringOffsetClassName='focus-visible:ring-offset-card'
          />
          <p className={`${sans} mt-5 uppercase md:mt-[3.4cqw]`} style={capsStyle(16, 20)}>
            Saturday, {WEDDING_DATE.replaceAll(' ', '\u00a0')}
          </p>
          <h1
            className={`${serif} mt-6 text-balance leading-tight md:mt-[3cqw]`}
            style={{ fontSize: size(44, 84), color: palette.ink }}
          >
            {/* The ampersand stays with the second name when the names wrap. */}
            {bride} <span style={{ color: palette.rust }}>&amp;</span>
            {'\u00a0'}
            {groom}
          </h1>
          {/* The venue in the couple's hand, as on the save the date; the town stays printed. */}
          <div className='mt-5 flex flex-col items-center gap-1 md:mt-[3.2cqw]'>
            <p
              className={`${script} whitespace-nowrap text-accent leading-tight`}
              style={{ fontSize: size(24, 30) }}
            >
              {VENUE.name}
            </p>
            <p className={`${sans} text-muted-foreground`} style={{ fontSize: size(16, 19) }}>
              {VENUE.town}
            </p>
          </div>
          {introText ? (
            <p className='mx-auto mt-6 max-w-md text-pretty text-base text-muted-foreground leading-7'>
              {introText}
            </p>
          ) : null}
          {rsvpHref ? (
            <Link
              href={rsvpHref}
              className={`${sans} mt-8 inline-flex min-h-11 items-center bg-primary px-8 text-[0.8125rem] text-primary-foreground uppercase tracking-[0.24em] transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card`}
            >
              RSVP
            </Link>
          ) : null}
        </section>

        <Image
          src={`${PLATES}/home-sprig.png`}
          alt=''
          width={560}
          height={1110}
          className='hp-sprig pointer-events-none h-auto'
        />

        <section
          aria-label='Still to come'
          className='hp-card hp-notes text-center'
          style={cardStockStyle}
        >
          <p className={`${serif} italic leading-snug`} style={{ fontSize: size(26, 44) }}>
            Schedule and accommodations <br />
            coming soon
          </p>
        </section>

        {faq && faq.items.length > 0 ? (
          <section
            id='faq'
            aria-labelledby='faq-heading'
            className='hp-card hp-faq'
            style={cardStockStyle}
          >
            <h2
              id='faq-heading'
              className={`${serif} text-balance leading-tight`}
              style={{ fontSize: size(30, 56) }}
            >
              {faq.heading}
            </h2>
            <dl className='mt-3 md:mt-[0.6cqw]'>
              {faq.items.map((item) => (
                <div
                  key={item.question}
                  className='border-muted-foreground/30 border-b py-4 last:border-b-0 md:py-[1.2cqw]'
                >
                  <dt className={`${serif} font-medium`} style={{ fontSize: size(20, 34) }}>
                    {item.question}
                  </dt>
                  <dd
                    className={`${sans} mt-1 whitespace-pre-line text-pretty text-muted-foreground leading-[1.75]`}
                    style={{ fontSize: size(16, 22) }}
                  >
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
      </div>
    </main>
  )
}

export const BluebirdHomeMobile = BluebirdHome
