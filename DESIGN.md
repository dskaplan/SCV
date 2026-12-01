---
name: Field Notes · Bluebird
description: A naturalist's field book pressed on cotton stock, for Micaela & David at Mill Grove.
colors:
  paper: "#F7F5F0"
  card-stock: "#FBFAF6"
  navy-ink: "#23303B"
  faded-ink: "#515C66"
  bluebird: "#5B7FA6"
  sage: "#A8B5A0"
  linen: "#E6DDD0"
  rust: "#C0794B"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.25
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1.2
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.24em"
  detail:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.2em"
  margin-note:
    fontFamily: "La Belle Aurore, cursive"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.3
rounded:
  none: "0px"
  focus: "2px"
spacing:
  gutter: "16px"
  stack: "24px"
  section: "48px"
  section-wide: "64px"
components:
  button-primary:
    backgroundColor: "{colors.navy-ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 32px"
    height: "44px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.navy-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 32px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.navy-ink}"
    textColor: "{colors.paper}"
  link-quiet:
    textColor: "{colors.faded-ink}"
    typography: "{typography.label}"
    height: "44px"
  paper-card:
    backgroundColor: "{colors.card-stock}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.none}"
    padding: "48px 32px"
---

# Design System: Field Notes · Bluebird

## Overview

**Creative North Star: "The Pressed Field Book"**

A naturalist's field book, printed. The observer's half gives the system its precision: ink on paper, details set down in small spaced capitals, one drawing (the couple's pair of Eastern Bluebirds) and one pencilled note in the margin. The letterpress half gives it weight: heavy cotton stock, pressed botanicals, linen over satin. The spirit, in the couple's words: quiet, observed, a little hand-touched.

Density is low and deliberate. Generous white space does the "classy" part; the formality is garden cocktail, not black tie. Reading pages are flat paper divided by hairline rules. The home page and the save the date are the couple's paper suite laid on a linen table: cotton cards with a resting shadow, set down at a barely-there angle, with a pressed sage sprig tucked among them. Colour is mostly paper and ink; bluebird and sage do the quiet work, and rust appears once.

Motion is natural history, not interface: tapped, the bluebirds sing their song. Nothing else moves for its own sake.

**Key Characteristics:**
- Paper and navy ink carry nearly every pixel.
- Cormorant Garamond for names and headings, Jost for details, La Belle Aurore for one margin note.
- Flat paper for reading pages; on the home page and save the date, held cards on a linen ground.
- Square, printed controls in small spaced capitals.
- The couple's bird, a pair of Eastern Bluebirds on a branch (loose ink sketch with a light watercolour wash), leads every page and makes the favicon. Pressed botanicals are the only other illustrations.

## Colors

Mostly paper and ink, with two quiet field colours and one rust accent.

### Primary
- **Navy Ink** (navy-ink): all body copy, names, headings and the primary button fill. Reads as fountain-pen ink, never pure black (12.4:1 on paper).

### Secondary
- **Bluebird** (bluebird): focus rings, the small accent dot, the bluebirds' song. As text it passes only at large sizes (3.8:1 on paper), so it is reserved for type 24px and up.

### Tertiary
- **Rust** (rust): the ampersand between the names, and nothing else on that piece. 3.2:1 on paper: display sizes only.

### Neutral
- **Paper** (paper): the page itself.
- **Card Stock** (card-stock): the surface of a lifted card, a shade brighter than the page so it reads as a separate sheet.
- **Faded Ink** (faded-ink): secondary copy, venue town, answers, quiet links (6.2:1 on paper, 5.8:1 on card stock).
- **Linen** (linen): hairline rules and borders between sections.
- **Sage** (sage): the branch, leaves and botanical lines. Never text (2.0:1).

### Named Rules
**The Once Rule.** Rust appears once per piece (today: the ampersand in the couple's names). Never as a fill, a button, a link or foil.

**The Large-Only Rule.** Bluebird and rust are allowed as text only at 24px and above; anything smaller is navy ink or faded ink.

## Typography

**Display Font:** Cormorant Garamond (with Georgia, serif)
**Body Font:** Jost (with system-ui, sans-serif)
**Margin Note Font:** La Belle Aurore (with cursive)

**Character:** A light, literary serif for everything a guest would say aloud (names, headings, questions), against a clean geometric sans for everything they would look up (dates, times, directions). The hand-written face is the observer's pencil, not a typeface for content.

### Hierarchy
- **Display** (400, 3rem mobile / 4.5rem desktop, 1.25): the couple's names. One per page. On the save-the-date card it steps down to 2.6rem (3.75rem from 768px) to sit inside the card. On the invitation it scales with the page from 40px on phones to about 8rem at its 1280px cap, the page's one oversized moment.
- **Headline** (400, 1.875rem / 2.25rem, 1.2): card and section titles such as the FAQ title and notice titles.
- **Title** (500, 1.25rem / 1.5rem, 1.4): FAQ questions and the household's names; Medium so they hold at 20px on phones.
- **Body** (Jost 400, 1rem, 1.75): answers and prose, at most 65ch per line.
- **Detail** (Jost 400, 0.875rem to 1.125rem, 0.2em tracking from 768px and 0.14em on phones, uppercase): the date (1rem, 1.125rem from 768px) and the venue name (0.875rem). The town under the venue is Jost body size in normal case.
- **Label** (Jost 400, 0.8125rem, 0.24em tracking, uppercase): button text, eyebrows and quiet links. Never for facts a guest must read.
- **Margin Note** (La Belle Aurore, 1.5rem): one hand-written aside per piece, in bluebird. On the home page it is the bluebirds' song, "tur-a-lee"; on the save the date it is the venue's name, "John James Audubon Center", at 1.5rem to 1.75rem on one line, level with the card, with the town printed beneath; the date stays in printed capitals.

**Line breaks.** Headings and short centred lines use balanced wrapping; answers and messages use pretty wrapping so no word is stranded. Names keep the ampersand with the second name, and dates break only after the weekday.

### Named Rules
**The One Pencil Rule.** La Belle Aurore appears at most once per page or card, as an aside or a greeting. Never for names, dates, places, buttons or anything a guest must read to act.

**The Said-and-Looked-Up Rule.** Serif for what you would say aloud, Jost capitals for what you would look up. A time, date or place is never set in Cormorant, with one exception: the invitation sets the venue's name and town as a spoken line in Cormorant beneath "Ceremony at five o'clock", as in its approved comp.

## Layout

A single centred column on paper, except the home page, which lays its three cards (welcome, notes to come, questions) overlapping on linen: at comp positions from 768px, stacked full width on phones. Content sits in a narrow measure (about 42rem for reading sections, 48rem for the opening) with 16px side gutters on phones. In the opening, the date and venue form one tight group (12px apart), separated from the names by 32px (40px from 768px). Sections stack vertically, each separated by a full-width hairline linen rule and 48px of vertical space (64px from 768px up). Inside a section, items stack with 24px gaps.

Mobile-first, with the project's breakpoints at 768px (`md`) and 1024px (`lg`). The opening is centred; reference content (FAQ) is left-aligned within its centred column for scanning. Tap targets are at least 44px high.

### Named Rules
**The White Space Rule.** When in doubt, add space rather than ornament. A section with one line in it still gets its full 48px.

## Elevation & Depth

Flat by default. Pages are one sheet of paper; structure comes from hairline rules, tone and white space. The single exception is a piece a guest would hold (the save the date, a notice): it lifts as a card of brighter stock with a woven linen texture and a soft resting shadow.

### Shadow Vocabulary
- **Resting card** (`box-shadow: 0 0 0 1px rgba(35,48,59,0.04), 0 1px 1px rgba(35,48,59,0.08), 0 3px 6px -2px rgba(35,48,59,0.06), 0 24px 48px -16px rgba(35,48,59,0.16)`): a thick card lying on paper. A crisp contact edge plus a wide, soft fall-off.

### Named Rules
**The Held-Piece Rule.** Only something a guest would hold in their hand gets the card and shadow. On the home page each part is written as such a piece (a welcome card, a notes card, a questions card); on reading pages, sections never become cards.

**The Barely-Tilted Rule.** Held cards rest at no more than about 1.5°, and less on phones (under 1°). The tilt should read as a card set down by hand, never as a design move.

## Shapes

Square-cornered throughout, like cut card stock: buttons, cards and rules have no radius. Lines are 1px hairlines in linen (dividers) or navy ink (outline buttons). The only curves come from the drawings: the bluebirds, their branch and the pressed botanicals. The focus ring is the one place a 2px radius appears.

## Components

### Buttons
Printed and quiet.
- **Shape:** square (0px), at least 44px tall, 32px side padding.
- **Primary:** navy ink fill, paper text, Jost label capitals with 0.3em tracking. One per view, for the main action (RSVP).
- **Printed RSVP (invitation only):** the approved comp's printed button: square, a 4px slate-ink edge (#415768), a 3px paper hairline inside it, then the slate face; paper text (6.9:1). Navy ink as it prints on cotton stock, kept to the invitation so it reads as a deliberate variant.
- **Outline:** 1px navy ink border, ink text; on hover it fills with ink and the text turns paper.
- **Quiet link:** faded ink label capitals; on hover the text darkens to ink and gains an underline with a 4px offset.
- **Focus:** 2px bluebird ring with a 4px offset.

### Cards / Containers
- **Corner Style:** square (0px).
- **Background:** card stock with the woven linen texture.
- **Shadow Strategy:** resting card (see Elevation & Depth).
- **Border:** none; the contact shadow draws the edge.
- **Internal Padding:** 48px by 32px on phones, 64px by 56px from 768px.

### Inputs / Fields
- **Style:** square (0px), at least 44px tall, 1px linen border on paper, Jost at 1rem (16px, so phones don't zoom in on focus).
- **Labels:** Jost body labels above each field; field groups headed by spaced Jost capitals in faded ink, guest names as Cormorant legends.
- **Focus:** the bluebird focus ring.
- **Error:** a plain alert above the form, naming the problem and what to do.
- Shared controls (the app's Button, Input and Card) pick this up on Bluebird pages through the `[data-wedding-template="bluebird"]` overrides in `globals.css`.

### The Trail (signature, invitation)
- A dotted sage path, 3.5px round-capped dashes on a 3/9 rhythm, runs from the names down through each stop of the evening to the RSVP. Sage markers sit beside each stop on tablet and up, and above it on phones. Pressed-leaf plates sit along it.
- Each stretch draws itself as it scrolls into view (a scroll-driven mask, only where supported and only without reduced motion); the trail is fully visible by default.

### Notice Card
- A held piece for moments between states ("RSVPs not yet open", "Invitations to come", not found): paper card, the bluebirds small, Headline title, one body sentence, and one outline button back to the website.

### FAQ List
- Headline-sized title, centred. Each question is a Title-weight serif line; its answer follows in faded-ink body text, keeping the couple's line breaks. Items are separated by linen hairlines with 20px vertical padding.

### Linen Ground and Card Stock
- **Linen ground** (around #D3CABE, a seamless 512px procedural tile): the table under the home page and the save the date.
- **Card stock** (around #F1ECE3, a seamless 600px tile) with the resting card shadow; cards are square-cut.
- **Pressed sage sprig:** a raster with its own soft contact shadow, tucked beside or between cards, below the top card.

### The Bluebirds (signature)
- A male and a female Eastern Bluebird facing each other on a branch: the couple's own sketch redrawn as loose black ink line with a light, patchy watercolour wash (muted blue backs, dusty rust-orange breasts, white bellies left as paper). A raster (`public/templates/bluebird/plates/bluebirds.png`), shared through the `Bluebirds` component. It heads every page.
- On the home page it is a button ("Say hello to the bluebirds"). Tapped, "tur-a-lee", the Eastern Bluebird's song, drifts up above the pair as a La Belle Aurore margin note in bluebird, then fades. Easing is `cubic-bezier(0.16, 1, 0.3, 1)`; with reduced motion the song only fades.
- The save the date's bluebirds sing the same way when tapped. When a guest returns from updating their details, the pair sing once unprompted, 700ms after the card appears: their thank-you, beside the printed "Your details were updated." The song is transient, so the venue stays the card's one standing pencilled note.
- Cropped to the male's head and breast, it is the favicon.

## Do's and Don'ts

### Do:
- **Do** keep every page to paper and navy ink first; reach for bluebird or sage only for focus, the margin note and botanical lines.
- **Do** separate sections with a full-width linen hairline and at least 48px of space.
- **Do** set dates, times and places in Jost capitals with 0.25em tracking.
- **Do** keep every tap target at least 44px tall.
- **Do** give every animation a reduced-motion version.

### Don't:
- **Don't** use rust more than once per piece, or ever as a fill, button or foil.
- **Don't** set bluebird or rust text below 24px, or sage text at any size.
- **Don't** use La Belle Aurore more than once per page or card, or for anything a guest must read to act.
- **Don't** round corners on buttons or cards.
- **Don't** lift page sections onto cards; only held pieces get the card and shadow.
- **Don't** add illustrations or icons beside the bluebirds and the botanicals.
- **Don't** tilt a card more than about 1.5°, or mirror-tile a texture (it draws a visible lattice); textures are seamless tiles.
