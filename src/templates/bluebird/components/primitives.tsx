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
    <p className={`${sans} text-[0.8125rem] text-muted-foreground uppercase tracking-[0.24em]`}>
      {children}
    </p>
  )
}
