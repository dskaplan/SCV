import type { CSSProperties } from 'react'
import { aureliaSans, bluebirdScript, voyageDisplay } from '~/templates/fonts'
import type { TemplateTheme } from '~/templates/types'

/**
 * Bluebird theme — "Field Notes" from the Mill Grove mood board. Mostly paper
 * and navy ink; bluebird and sage do the quiet work; rust appears once per page.
 * Cormorant Garamond (headings) and Jost (details) are shared with Voyage and
 * Aurelia; La Belle Aurore is for one margin note per page.
 *
 * oklch values are `L C H` triples consumed via `oklch(var(--token))`.
 */
const paper = '0.9703 0.0070 88.64' // #F7F5F0
const card = '0.9848 0.0054 95.10' // #FBFAF6
const ink = '0.3023 0.0266 244.36' // #23303B
const bluebird = '0.5852 0.0728 251.08' // #5B7FA6
const linen = '0.9011 0.0201 77.31' // #E6DDD0
const mutedInk = '0.47 0.0216 243.26' // #515C66: 5.8:1 on card stock, clear of AA where the texture darkens it

const cssVars: CSSProperties = {
  '--background': paper,
  '--foreground': ink,
  '--card': card,
  '--card-foreground': ink,
  '--popover': card,
  '--popover-foreground': ink,
  '--primary': ink,
  '--primary-foreground': paper,
  '--secondary': linen,
  '--secondary-foreground': ink,
  '--muted': linen,
  '--muted-foreground': mutedInk,
  '--accent': bluebird,
  '--accent-foreground': paper,
  '--border': linen,
  '--input': linen,
  '--ring': bluebird,
  '--tpl-heading-font': 'var(--tpl-voyage-display)',
  '--tpl-body-font': 'var(--tpl-aurelia-sans)',
  '--tpl-label-font': 'var(--tpl-aurelia-sans)',
  '--tpl-script-font': 'var(--tpl-bluebird-script)',
} as CSSProperties

export const bluebirdTheme: TemplateTheme = {
  fontClassName: `${voyageDisplay.variable} ${aureliaSans.variable} ${bluebirdScript.variable}`,
  rootClassName:
    'bg-background text-foreground font-[family-name:var(--tpl-body-font)] selection:bg-[oklch(var(--accent)/0.22)] selection:text-foreground',
  cssVars,
}
