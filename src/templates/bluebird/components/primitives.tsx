import type { CSSProperties, ReactNode } from 'react'

export const serif = 'font-[family-name:var(--tpl-heading-font)]'
export const sans = 'font-[family-name:var(--tpl-label-font)]'
export const script = 'font-[family-name:var(--tpl-script-font)]'

export const VENUE = {
  name: 'John James Audubon Center',
  town: 'Audubon, Pennsylvania',
} as const

// shortcut: one-off template, fixed like VENUE; the app only reads a date from an event named "Wedding Day".
export const WEDDING_DATE = '11 September 2027'

/** Venue on two lines so the long name never wraps mid-phrase. */
export const venueLines = (
  <>
    <span className='block text-balance'>{VENUE.name}</span>
    <span className={`${sans} mt-1 block text-base normal-case tracking-normal`}>{VENUE.town}</span>
  </>
)

/** Paper and ink, as hex for the few places tokens don't reach (SVG fills). */
export const palette = {
  paper: '#F7F5F0',
  ink: '#23303B',
  bluebird: '#5B7FA6',
  sage: '#A8B5A0',
  linen: '#E6DDD0',
  rust: '#C0794B',
} as const

const svg = (markup: string) => `url("data:image/svg+xml,${encodeURIComponent(markup)}")`

/** Linen-finish stock: a fine woven crosshatch pressed into the card. */
const linenFinish = svg(
  `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='w'><feTurbulence type='fractalNoise' baseFrequency='0.03 1.1' numOctaves='2' seed='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.14 0 0 0 0 0.19 0 0 0 0 0.23 0 0 0 0.04 0'/></filter><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='1.1 0.03' numOctaves='2' seed='8' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.14 0 0 0 0 0.19 0 0 0 0 0.23 0 0 0 0.04 0'/></filter><rect width='100%' height='100%' filter='url(#w)'/><rect width='100%' height='100%' filter='url(#f)'/></svg>`
)

// A thick card resting on paper: a crisp contact edge plus a soft, wide shadow.
export const paperCardStyle: CSSProperties = {
  backgroundImage: linenFinish,
  boxShadow:
    '0 0 0 1px rgba(35,48,59,0.04), 0 1px 1px rgba(35,48,59,0.08), 0 3px 6px -2px rgba(35,48,59,0.06), 0 24px 48px -16px rgba(35,48,59,0.16)',
}

/** Plates shipped for the Bluebird surfaces (public/templates/bluebird/plates). */
export const PLATES = '/templates/bluebird/plates'

/** The table the held pieces rest on: warm linen paper, tiled from the home comp. */
export const linenGroundStyle: CSSProperties = {
  backgroundColor: '#D3CABE',
  backgroundImage: `url(${PLATES}/home-ground.png)`,
  backgroundSize: '512px 512px',
}

/** A held piece: cotton card stock from the home comp, resting on the ground. */
export const cardStockStyle: CSSProperties = {
  backgroundColor: '#F2EEE6',
  backgroundImage: `url(${PLATES}/home-card.png)`,
  backgroundSize: '600px 600px',
  boxShadow: paperCardStyle.boxShadow,
}

export const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card'

export function Eyebrow({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <p className={`${sans} text-muted-foreground text-xs uppercase tracking-[0.3em]`}>{children}</p>
  )
}

/** The Eastern Phoebe on a branch — the site's header emblem. */
export function Phoebe({
  className,
  viewBox = '0 0 240 170',
  size,
  decorative = false,
}: Readonly<{
  className?: string
  /** Crop, e.g. to just the bird for the favicon. */
  viewBox?: string
  /** Fixed pixel size, for image renderers that need explicit dimensions. */
  size?: number
  /** Hide from assistive tech where something else names it (a labelled button, a favicon). */
  decorative?: boolean
}>) {
  const { ink, sage, paper } = palette
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox={viewBox}
      width={size}
      height={size}
      className={className}
      role='img'
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : 'An Eastern Phoebe perched on a branch'}
    >
      <defs>
        <linearGradient id='phoebe-cap' x1='0' y1='0' x2='0.3' y2='1'>
          <stop offset='0' stopColor='#4A5560' />
          <stop offset='1' stopColor='#9AA3AB' />
        </linearGradient>
      </defs>
      {/* branch + leaves */}
      <path d='M18 136 Q120 120 226 104' fill='none' stroke={sage} strokeWidth='2' />
      <path d='M20 135 q10 -12 26 -4 q-12 8 -26 4z' fill='#DDE3D8' stroke={sage} />
      <path d='M196 108 q4 -14 18 -16 q-4 14 -18 16z' fill='#DDE3D8' stroke={sage} />
      <path d='M170 112 q12 4 14 18 q-12 -4 -14 -18z' fill='#DDE3D8' stroke={sage} />
      {/* tail */}
      <path
        className='phoebe-tail'
        d='M132 108 L150 156 L160 151 L143 104 Z'
        fill='#C9D0D6'
        stroke={ink}
      />
      {/* body */}
      <path
        d='M78 62 C70 86 84 114 112 121 C128 124 141 114 143 101 C141 80 128 60 112 48 C100 40 82 45 78 62 Z'
        fill={paper}
        stroke={ink}
        strokeWidth='1.5'
      />
      {/* cap */}
      <path
        d='M77 61 C74 42 92 31 108 37 C118 41 121 50 118 57 C104 52 89 55 77 61 Z'
        fill='url(#phoebe-cap)'
        stroke={ink}
      />
      {/* wing */}
      <path
        d='M112 62 C131 70 143 92 141 113 C132 105 118 89 110 70 Z'
        fill='#C9D0D6'
        stroke={ink}
      />
      <path d='M118 74 C126 84 132 96 134 106' fill='none' stroke={ink} strokeWidth='0.6' />
      {/* bill, eye, feet */}
      <path d='M78 55 L63 58 L78 61 Z' fill={ink} />
      <circle cx='89' cy='51' r='2' fill={ink} />
      <path d='M104 120 l-2 7 M114 122 l-1 6' stroke={ink} strokeWidth='1.2' />
    </svg>
  )
}

/** "M & D" — initials stay small under the bird. */
export function Monogram({
  initials,
  className = '',
}: Readonly<{ initials: [string, string]; className?: string }>) {
  return (
    <p className={`${serif} tracking-[0.2em] ${className}`}>
      {initials[0]} <span className='text-accent italic'>&amp;</span> {initials[1]}
    </p>
  )
}
