import Image from 'next/image'
import Link from 'next/link'
import { type CSSProperties, type ReactNode, useId } from 'react'
import {
  palette,
  sans,
  serif,
  VENUE,
  WEDDING_DATE,
} from '~/templates/bluebird/components/primitives'
import type { TemplateSurfaceProps } from '~/templates/types'

// shortcut: one-off template, fixed like VENUE and WEDDING_DATE; move to the dashboard's Invitation copy if it ever needs editing.
const DETAILS = {
  ceremony: 'Ceremony at five o’clock',
  attire: 'Garden cocktail attire',
  reception: 'Reception to follow',
  replyBy: '15 July 2027',
} as const

const DEFAULT_INVITE_LINE = 'We would love for you to join us as we marry'
const PLATES = '/templates/bluebird/plates'
/** Navy ink as it prints on cotton stock in the approved comp: a softer slate (6.9:1 with paper). */
const BUTTON_INK = '#415768'

/**
 * The approved comp is 1024px wide; every measure below is its pixel value in
 * container units, so the page matches the comp at that width and scales with
 * the screen. Type has floors so it stays readable on phones.
 */
const cq = (px: number) => `${(px / 10.24).toFixed(3)}cqw`
const pct = (px: number) => `${(px / 10.24).toFixed(2)}%`

// 16px floor for older guests on phones; tracking set per breakpoint on the article (--inv-track).
const capsStyle: CSSProperties = {
  fontSize: `max(16px, ${cq(24)})`,
  letterSpacing: 'var(--inv-track)',
}
/** The stops sit a little right of centre in the comp, clear of the trail's markers. */
const stopTextStyle: CSSProperties = { ...capsStyle, paddingLeft: cq(66) }

/**
 * A sage marker where the trail touches a stop, at the comp's x position. Beside a stop's
 * text from tablet up; on phones the floored type is wider, so it sits where the trail arrives, above.
 */
function Stop({ x, top, beside = false }: Readonly<{ x: number; top?: string; beside?: boolean }>) {
  return (
    <span
      aria-hidden
      className={`absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full md:size-2.5 ${beside ? 'top-0 md:top-1/2' : 'top-0'}`}
      style={{ left: pct(x), top, backgroundColor: palette.sage }}
    />
  )
}

/** One stretch of the dotted trail between two stops, drawn in comp coordinates. */
function Trail({
  height,
  d,
  children,
}: Readonly<{ height: number; d: string; children?: ReactNode }>) {
  const maskId = useId()
  return (
    <div
      aria-hidden
      className='relative w-full'
      // Phones get a minimum stretch so the trail still reads as a path between taller stops.
      style={{ height: `max(${Math.round(height * 0.55)}px, ${cq(height)})` }}
    >
      <svg
        aria-hidden='true'
        className='absolute inset-0 size-full overflow-visible'
        viewBox={`0 0 1024 ${height}`}
        preserveAspectRatio='none'
      >
        {/* The mask draws the stretch as it scrolls into view; fully visible where unsupported. */}
        <mask
          id={maskId}
          maskUnits='userSpaceOnUse'
          x='-40'
          y='-40'
          width='1104'
          height={height + 80}
        >
          <path
            className='bluebird-trail-walk'
            d={d}
            fill='none'
            stroke='white'
            strokeWidth='40'
            pathLength={1}
            strokeDasharray='1'
          />
        </mask>
        <path
          d={d}
          mask={`url(#${maskId})`}
          fill='none'
          stroke={palette.sage}
          strokeWidth='3.5'
          strokeLinecap='round'
          strokeDasharray='3 9'
          vectorEffect='non-scaling-stroke'
        />
      </svg>
      {children}
    </div>
  )
}

type LeafProps = {
  /** The leaf plate file; its intrinsic size lets the browser reserve the space before it loads. */
  src: string
  size: readonly [number, number]
  x: number
  y: number
  w: number
  /** Extra classes, e.g. to move a sprig clear of text that is wider on phones. */
  className?: string
}

/** A pressed leaf plate at its comp position, relative to the row or stretch it sits on. */
function Leaf({ src, size, x, y, w, className = '' }: Readonly<LeafProps>) {
  return (
    <Image
      src={src}
      alt=''
      width={size[0]}
      height={size[1]}
      className={`pointer-events-none absolute h-auto ${className}`}
      style={{ left: cq(x), top: cq(y), width: cq(w) }}
    />
  )
}

/** A stop's row: a full-width band so markers and leaves keep the comp's x positions. */
function StopRow({ minHeight, children }: Readonly<{ minHeight: number; children: ReactNode }>) {
  return (
    <div
      className='relative flex items-center justify-center pt-3 md:pt-0'
      style={{ minHeight: cq(minHeight) }}
    >
      {children}
    </div>
  )
}

export function BluebirdInvitation({ weddingData, path }: Readonly<TemplateSurfaceProps>) {
  const bride = weddingData.brideFirstName ?? ''
  const groom = weddingData.groomFirstName ?? ''
  const copy = weddingData.invitation
  const rsvpHref = `${path}/rsvp`

  return (
    <main className='min-h-screen w-full bg-background text-foreground'>
      <article className='mx-auto w-full max-w-[1280px] px-4 [--inv-track:0.16em] [container-type:inline-size] md:px-0 md:[--inv-track:0.22em]'>
        <header className='flex flex-col items-center text-center' style={{ paddingTop: cq(48) }}>
          <Image
            src={`${PLATES}/home-phoebe.png`}
            alt='An Eastern Phoebe perched on a branch'
            width={980}
            height={703}
            priority
            className='h-auto object-contain'
            style={{ width: `max(150px, ${cq(240)})` }}
          />
          <p
            className={`${sans} mx-auto text-balance uppercase`}
            style={{ ...capsStyle, lineHeight: 2, maxWidth: cq(640), marginTop: cq(2) }}
          >
            {copy?.preface ?? DEFAULT_INVITE_LINE}
          </p>
          <h1
            className={`${serif} font-light leading-none`}
            style={{ fontSize: `max(40px, ${cq(103)})`, marginTop: cq(18) }}
          >
            {bride} <span style={{ color: palette.rust }}>&amp;</span> {groom}
          </h1>
          {copy?.message ? (
            <p className='mt-6 max-w-xl whitespace-pre-line px-4 text-base text-muted-foreground leading-7'>
              {copy.message}
            </p>
          ) : null}
        </header>

        <Trail height={105} d='M452,5 C445,40 330,45 290,68 S265,92 265,105' />

        <ol>
          <li>
            <StopRow minHeight={36}>
              <Stop x={265} beside />
              <p className={`${sans} uppercase`} style={stopTextStyle}>
                Saturday, {WEDDING_DATE}
              </p>
              <Leaf
                src={`${PLATES}/leaf-1.png`}
                size={[312, 440]}
                x={157}
                y={12}
                w={111}
                className='translate-y-8 md:translate-y-0'
              />
            </StopRow>
          </li>
          <li>
            <Trail height={104} d='M265,0 C275,40 330,48 420,52 S560,70 568,104' />
            <div className='text-center' style={{ paddingLeft: cq(66) }}>
              <p className={`${sans} uppercase`} style={capsStyle}>
                {DETAILS.ceremony}
              </p>
              <p
                className={serif}
                style={{ fontSize: `max(18px, ${cq(33)})`, lineHeight: 1.35, marginTop: cq(8) }}
              >
                {VENUE.name},<br />
                {VENUE.town}
              </p>
            </div>
          </li>
          <li>
            <Trail height={91} d='M598,0 C585,30 520,38 420,42 S310,55 303,91' />
            <StopRow minHeight={36}>
              <Stop x={303} beside />
              <p className={`${sans} uppercase`} style={stopTextStyle}>
                {DETAILS.attire}
              </p>
            </StopRow>
          </li>
          <li>
            <Trail height={148} d='M303,0 C310,40 380,55 520,62 S740,75 748,140'>
              <Leaf src={`${PLATES}/leaf-2.png`} size={[234, 440]} x={758} y={12} w={61} />
            </Trail>
            <StopRow minHeight={34}>
              <Stop x={748} />
              <p className={`${sans} uppercase`} style={stopTextStyle}>
                {DETAILS.reception}
              </p>
            </StopRow>
          </li>
        </ol>

        <Trail
          height={184}
          d='M748,0 C745,45 600,55 460,60 S318,75 322,100 C330,135 480,140 515,176'
        >
          <Leaf src={`${PLATES}/leaf-3.png`} size={[256, 440]} x={220} y={30} w={75} />
          <Stop x={515} top={`${((176 / 184) * 100).toFixed(1)}%`} />
        </Trail>

        <footer
          className='flex flex-col items-center text-center'
          style={{ paddingBottom: cq(70) }}
        >
          <p
            className={`${sans} flex items-center uppercase`}
            style={{ ...capsStyle, minHeight: cq(36) }}
          >
            Kindly reply by {DETAILS.replyBy}
          </p>
          <Link
            href={rsvpHref}
            className={`${sans} inline-flex items-center justify-center border-4 text-primary-foreground uppercase transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background`}
            style={{
              ...capsStyle,
              letterSpacing: '0.3em',
              marginTop: cq(24),
              width: `max(160px, ${cq(200)})`,
              minHeight: `max(48px, ${cq(78)})`,
              // The approved comp's printed button: a slate-ink edge, a paper hairline, then the slate face.
              backgroundColor: BUTTON_INK,
              borderColor: BUTTON_INK,
              boxShadow: `inset 0 0 0 3px ${palette.paper}`,
            }}
          >
            RSVP
          </Link>
        </footer>
      </article>
    </main>
  )
}
