import type { ReactNode } from 'react'

export const serif = 'font-[family-name:var(--tpl-heading-font)]'
export const sans = 'font-[family-name:var(--tpl-label-font)]'
export const script = 'font-[family-name:var(--tpl-script-font)]'

export const VENUE = {
  name: 'John James Audubon Center',
  town: 'Audubon, Pennsylvania',
} as const

/** Venue on two lines so the long name never wraps mid-phrase. */
export const venueLines = (
  <>
    <span className='block text-balance'>{VENUE.name}</span>
    <span className={`${serif} mt-1 block text-sm normal-case italic tracking-normal`}>
      {VENUE.town}
    </span>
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

export function Eyebrow({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <p className={`${sans} text-muted-foreground text-xs uppercase tracking-[0.3em]`}>{children}</p>
  )
}

/** The Eastern Phoebe on a branch — the site's header emblem. */
export function Phoebe({ className }: Readonly<{ className?: string }>) {
  const { ink, sage, paper } = palette
  return (
    <svg viewBox='0 0 240 170' className={className} role='img' aria-labelledby='phoebe-title'>
      <title id='phoebe-title'>An Eastern Phoebe perched on a branch</title>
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
      <path d='M132 108 L150 156 L160 151 L143 104 Z' fill='#C9D0D6' stroke={ink} />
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
