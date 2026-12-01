# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Guests of Micaela LaRose and David Kaplan's wedding. Scope is the guest-facing site only (the Bluebird template); the couple's OSWP planning dashboard, Etta and vendor tools are out of scope for design work here.

- Most guests arrive from their household's personal link (save the date, later the invitation), sent by text or email and opened on a phone.
- A meaningful share are older relatives: legibility, generous tap targets and plain wording are requirements, not polish.
- Many guests travel to Audubon, Pennsylvania, so travel and lodging information will matter once it is published.

## Product Purpose

Give every guest, in one calm place, what they need to be there: the date and the place first, then RSVP when it opens, with the schedule, accommodations and FAQ as a practical reference they come back to. Success is a guest who knows when and where, has answered, and can find any detail in seconds, while the site still feels like the occasion rather than a logistics form.

## Positioning

A one-off site for one wedding, not a template-shop page: it is built around Mill Grove, the John James Audubon Center, and the couple's own bird: a pair of Eastern Bluebirds facing each other on a branch.

## Operating Context

- Wedding: 11 September 2027, John James Audubon Center, Audubon, Pennsylvania.
- Guest surfaces: home, household save the date (with "update your details"), invitation, RSVP, and a not-found page. While RSVPs are locked, the invitation link shows "invitations to come" instead of a 404.
- Content the couple edits in the OSWP dashboard reaches the site: home intro text, the FAQ section, events, and RSVP open/closed.
- Venue and date are fixed in the Bluebird template (`src/templates/bluebird/components/primitives.tsx`); the app only derives a wedding date from an event named "Wedding Day", and this wedding's event is named "Wedding".

## Capabilities and Constraints

- Next.js on Vercel (free tier) with Supabase Postgres (free tier); changes must stay within both.
- Bluebird's Invitation and content Sections currently borrow the Classic template's components (marked as a shortcut in `src/templates/bluebird/index.ts`).
- Undecided: the schedule and accommodations content ("coming soon" on the home page), the couple's story, photos, and registry.

## Brand Commitments

From the couple's design direction board, "Field Notes · Bluebird" (`.impeccable/references/field-notes-bluebird.png`, kept locally; `.impeccable/` is gitignored). Binding as stated:

- Spirit: "quiet, observed, a little hand-touched."
- Palette: Paper #F7F5F0, Navy ink #23303B, Bluebird #5B7FA6, Sage #A8B5A0, Linen #E6DDD0, Rust accent #C0794B. Mostly paper and ink; bluebird and sage do the quiet work; rust shows up once per piece, never as foil.
- Type: Cormorant Garamond for names and headings; Jost for details, times and directions; La Belle Aurore for margin notes only, one per piece.
- Formality: garden cocktail, not black tie. Linen over satin, heavy paper over shine, generous white space doing the "classy" part.
- Motif: a pair of Eastern Bluebirds on a branch, from the couple's own sketch (chosen 30 November 2026, replacing the Eastern Phoebe).
- Finish (print reference): cotton stock with a soft deckled edge, letterpress or blind deboss for the birds, pressed native botanicals tucked into envelopes.

## Evidence on Hand

- Couple names, date and venue (above).
- FAQ: one published question so far ("Will there be snacks?"), edited in the dashboard.
- The bluebirds illustration (`public/templates/bluebird/plates/bluebirds.png`, from the couple's sketch `test-bird.jpg`) and the direction board.
- Not yet available, and not to be invented: schedule, accommodations, travel details, story text, photos, registry, wedding party.

## Product Principles

1. When and where come first; everything else supports a guest getting there.
2. Practical, but never a form: logistics are presented with the same care as the names.
3. Quiet over showy: white space and restraint carry the formality.
4. Only real details: placeholders say "coming soon" rather than inventing content.
5. Works first for a phone in a relative's hand.

## Accessibility & Inclusion

Older guests on phones: body text at least 16px, tap targets at least 44×44px, WCAG AA contrast (rust and bluebird text only at sizes where they pass), plain wording, and every motion with a reduced-motion alternative.
