/**
 * Bluebird Template — a one-off "Field Notes" site for the Mill Grove wedding.
 */

import { BluebirdHome, BluebirdHomeMobile } from '~/templates/bluebird/components/home'
import { BluebirdInvitation } from '~/templates/bluebird/components/invitation'
import { BluebirdMinimal } from '~/templates/bluebird/components/minimal'
import { BluebirdSaveTheDate } from '~/templates/bluebird/components/save-the-date'
import { bluebirdTheme } from '~/templates/bluebird/theme'
import { bluebirdMeta } from '~/templates/catalog'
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
    Invitation: BluebirdInvitation,
    // shortcut: borrowed Classic sections, recoloured by the theme; Bluebird's home renders its own FAQ instead.
    Sections: ClassicSections,
  },
}
