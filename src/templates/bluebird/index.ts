/**
 * Bluebird Template — a one-off "Field Notes" site for the Mill Grove wedding.
 */

import { BluebirdHome, BluebirdHomeMobile } from '~/templates/bluebird/components/home'
import { BluebirdMinimal } from '~/templates/bluebird/components/minimal'
import { BluebirdSaveTheDate } from '~/templates/bluebird/components/save-the-date'
import { bluebirdTheme } from '~/templates/bluebird/theme'
import { bluebirdMeta } from '~/templates/catalog'
import { ClassicInvitation } from '~/templates/classic/components/invitation'
import { ClassicSections } from '~/templates/classic/components/sections'
import type { WeddingTemplate } from '~/templates/types'

export const bluebirdTemplate: WeddingTemplate = {
  ...bluebirdMeta,
  theme: bluebirdTheme,
  components: {
    Home: BluebirdHome,
    HomeMobile: BluebirdHomeMobile,
    Minimal: BluebirdMinimal,
    SaveTheDate: BluebirdSaveTheDate,
    // shortcut: borrowed Classic surfaces, recoloured by the theme; replace when Bluebird's own Invitation is built.
    Invitation: ClassicInvitation,
    Sections: ClassicSections,
  },
}
