---
name: Daybreak
description: A once-a-day AI/tech brief laid out as frosted glass panes floating at real depth in a dawn-lit room.
colors:
  signal: "#be3219"
  signal-ink: "#a32a14"
  signal-wash: "#ffe3da"
  sunrise: "#ff5a3c"
  lane: "#2f4fcf"
  lane-ink: "#2440ae"
  lane-wash: "#e2e8ff"
  ink: "#0e1220"
  ink-2: "#3a4159"
  ink-3: "#555d78"
  paper: "#ffffff"
  glass: "rgb(255 255 255 / 0.52)"
  glass-lifted: "rgb(255 255 255 / 0.9)"
  inset: "rgb(255 255 255 / 0.62)"
  sunk: "rgb(14 18 32 / 0.08)"
  rule: "rgb(14 18 32 / 0.09)"
  rule-2: "rgb(14 18 32 / 0.16)"
  shadow-tint: "#1e285a"
  dawn-1: "#fce6d6"
  dawn-2: "#f3dae6"
  dawn-3: "#d9daf5"
  dawn-4: "#bcd0f5"
typography:
  display:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  title-lead:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  body-compact:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    letterSpacing: "0.01em"
  label-strong:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  data:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0"
    fontFeature: "tnum"
rounded:
  hairline: "1px"
  focus: "6px"
  seg-item: "10px"
  ctl: "12px"
  seg-track: "14px"
  surface: "16px"
  row: "18px"
  pane: "28px"
  pill: "999px"
spacing:
  gutter-sm: "12px"
  gutter: "24px"
  pane-pad-sm: "16px"
  pane-pad: "20px"
  pane-pad-lg: "28px"
  column-gap: "20px"
  column-gap-xl: "24px"
  container: "88rem"
components:
  pane:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pane}"
    padding: "20px"
  story-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.row}"
    padding: "16px"
  story-row-lifted:
    backgroundColor: "{colors.glass-lifted}"
    textColor: "{colors.ink}"
    rounded: "{rounded.row}"
  button-raised:
    backgroundColor: "{colors.inset}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.ctl}"
    padding: "7px 14px"
  button-raised-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-raised-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.ctl}"
    padding: "7px 15px"
  segmented-track:
    backgroundColor: "{colors.sunk}"
    rounded: "{rounded.seg-track}"
    padding: "4px"
  segmented-item-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.seg-item}"
    padding: "7px 14px"
  field:
    backgroundColor: "{colors.inset}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.ctl}"
    padding: "9px 14px"
  field-active:
    backgroundColor: "{colors.lane-wash}"
    textColor: "{colors.lane-ink}"
  list-item-selected:
    backgroundColor: "{colors.lane-wash}"
    textColor: "{colors.lane-ink}"
    rounded: "{rounded.ctl}"
    padding: "8px 10px"
  floating-surface:
    backgroundColor: "{colors.glass-lifted}"
    textColor: "{colors.ink}"
    rounded: "{rounded.surface}"
  switch-on:
    backgroundColor: "{colors.sunrise}"
    rounded: "{rounded.pill}"
    width: "44px"
    height: "26px"
  chip-must-read:
    textColor: "{colors.signal}"
    typography: "{typography.label-strong}"
---

# Design System: Daybreak

## Overview

**Creative North Star: "Floating Glass"** (internal name: Spatial Panes)

The brief floats as frosted panes at real depth in a dawn-lit room, and whatever the reader focuses comes toward them. Depth is the structure, not decoration: the room is a fixed sunrise gradient with two slow light pools drifting behind; content always sits on white glass panes; panes sit at different distances; and a story row comes off its pane on hover, focus or j/k. The world replaces an earlier flat editorial strip board that was rejected as flat, and it refuses the dark card-grid SaaS default just as firmly.

Density stays operational. One forward pane carries the day's synthesis at the largest reading size on the page, then the stories as flush rows separated by hairlines. On a wide screen a filters pane stands angled back on the left and a signal pane on the right; both swing square when hovered or focused. On a phone there is one forward pane, filters move into a glass bottom sheet, and depth arrives with the scroll instead of the pointer.

Motion is one curve family and one entrance per view change. The room is light, warm at the top and cool at the bottom, chosen for a morning catch-up of a few minutes.

**Key Characteristics:**
- A fixed four-stop sunrise room; nothing ever sits on the bare room except the footer line.
- White frosted panes (26px blur, bright rim, long soft blue-grey cast shadow, 28px corners).
- Rows flush in the pane at rest; lifted glass strips only on hover, focus, j/k or open.
- Side panes tilt back 6deg at 64rem and wider; pointer parallax for fine pointers only.
- Hanken Grotesk for every word; JetBrains Mono only for counts, dates and times.
- Coral means must-read or urgency. Nothing else.

## Colors

A cool ink-on-white-glass palette in a warm-to-cool dawn room, with one coral voice for urgency and one blue lane for selection.

### Primary
- **Signal Coral** (signal): the must-read voice in text: the "Must read" chip label, the lead group label, the must-read count in the signal pane, the fill of a five-of-five importance meter. Holds at least 4.5:1 on the warmest glass.
- **Signal Coral, deep** (signal-ink): urgency text that must read as a warning, such as the stale or lagging-data notice in the top bar.
- **Sunrise** (sunrise): the same coral at full brightness for non-text marks only: the dot before a must-read chip, the dot on the stale notice, the on-state of the high-signal switch, the input caret.
- **Signal Wash** (signal-wash): text selection highlight only.

### Secondary
- **Lane Blue** (lane): the keyboard focus outline and the filled company bars in the signal pane.
- **Lane Ink** (lane-ink) on **Lane Wash** (lane-wash): the selected state of list choices and dropdown fields: a chosen company, an active filter field, a removable filter chip, the highlighted command palette row. Its border variant is lane at 45% alpha; the search focus ring is lane at 14% alpha.

### Neutral
- **Night Ink** (ink): headlines, body, the brief, the pressed state of a raised button, the primary button fill.
- **Slate Ink** (ink-2): secondary text, control labels, lead summaries.
- **Mist Ink** (ink-3): labels, metadata, read headlines, placeholders. Checked at 4.9:1 or better on every glass tint the room produces.
- **Paper** (paper): text on ink fills, the raised segment, the fully lifted control.
- **Glass** (glass), **Lifted Glass** (glass-lifted), **Inset** (inset): pane body, lifted row and floating surfaces, and control wells respectively.
- **Sunk** (sunk): unfilled meter bars, recessed segment tracks, skeleton blocks.
- **Rule** (rule) and **Rule Strong** (rule-2): hairlines between rows and inside panes; the footer top border and underline decorations.
- **Shadow Tint** (shadow-tint): the blue-grey every cast shadow is mixed from; never used as a fill.
- **Dawn 1 to 4** (dawn-1 to dawn-4): the room gradient at 165deg, peach to rose to lavender to sky. Room only; never a pane or control fill.

### Named Rules
**The Coral Means Now Rule.** Signal and sunrise mark must-read stories and urgency (stale data, a lagging job, the high-signal filter that is literally "only urgent"). They are never a routine active, selected or hover state.

**The Three Active States Rule.** Active is shown by material, not by colour: a raised white segment for the current section or mode; lane-wash with lane-ink for a selected choice in a list or field; an ink fill for a pressed raised button (current page, mobile filter toggle with filters applied).

**The Room Is Not a Surface Rule.** The dawn colours belong to the room behind the glass. Content always sits on a pane or a floating surface.

## Typography

**Display Font:** Hanken Grotesk (with ui-sans-serif, system-ui)
**Body Font:** Hanken Grotesk
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SFMono-Regular), data only

**Character:** One warm, slightly condensed grotesk carries the whole voice from page titles to control labels, tightened with negative tracking as it grows; mono appears only where a number needs to line up.

### Hierarchy
- **Display** (800, 30px, 1.1, -0.02em): page titles on Companies, Who appears together, Trends and Archive. The 40px display step exists in the scale but is used once; the product never shouts above 30px.
- **Lede** (500, 19px on phones to 21px from 40rem, 1.5): the day's brief, the largest reading text on the page, max 60rem.
- **Title** (700, 17px, 1.2): story headlines. **Title, lead** (700, 21px): headlines in a day's lead group, the only difference between lead and ordinary rows.
- **Body** (400, 16px, 1.55): lead-row summaries and explanatory copy, capped at 68ch where it runs long. **Body, compact** (400, 15px, 1.5): the summary in every ordinary story row.
- **Label** (500, 13px, 0.01em): metadata, sources, tags, control text (600 on controls).
- **Label Strong** (700, 12px, 0.08em, uppercase): the name of a pane group (Range, Narrow, Today's signal, Companies in range). Chips use the same face at 0.06em.
- **Data** (JetBrains Mono, 12px, tabular): dates, times, counts, pagination ranges.

### Named Rules
**The One Voice Rule.** Hanken Grotesk is the voice. JetBrains Mono is only for counts, dates and times; never for labels, headings or decoration.

**The Label Is the Heading Rule.** An uppercase label names a group in place of a heading. It never sits above a heading as a kicker.

## Layout

A centered frame of 88rem with 12px gutters on phones and 24px from 40rem, shared by the top bar, every view and the footer so content edges never shift between views. The top bar is a sticky glass pill inset 12 to 16px from the viewport top.

The Brief is a pane grid: one column below 64rem; filters pane (15.5rem) plus forward pane from 64rem; filters, forward pane and a 17rem signal pane from 80rem. Column gap is 20px, 24px at 80rem. Analysis views reuse the same 15.5rem left pane beside a forward pane. Side panes pad 20px; forward panes pad 16px on phones and 28px from 40rem.

Rows bleed 12px (16px from 40rem) past the pane's text edge so a lifted row's glass extends beyond the text it holds, and hairlines are inset to the text edge.

Below 64rem filters move into a bottom sheet: a floating surface 8px from the screen edges, 28px corners, at most 85% of the dynamic viewport. The section nav drops to its own scrolling row inside the top bar.

## Elevation & Depth

Depth is the structure. Every shadow is stacked and offset downward, tinted from shadow-tint, with a 1px inner white rim on top so each piece of glass catches light at its upper edge. There are no zero-offset glows and no coloured halos. Panes add a 26px backdrop blur with 1.6 saturation; floating surfaces use 24px.

Spatial depth: at 64rem and wider (every pointer type), the left pane tilts back with rotateY(6deg) from its right edge and the right pane with rotateY(-6deg) from its left edge, both under 1600px perspective; hovering or focusing inside either swings it square over 700ms. With a fine pointer, the pointer writes --px and --py (-1 to 1) once per frame and side panes drift up to 8px against it while the forward pane drifts up to 6px with it.

### Shadow Vocabulary
- **Pane** (`inset 0 1px 0 rgb(255 255 255 / 0.95), 0 1px 2px rgb(30 40 90 / 0.06), 0 12px 24px -12px rgb(30 40 90 / 0.16), 0 40px 80px -32px rgb(30 40 90 / 0.34)`): every pane at rest.
- **Lift** (`inset 0 1px 0 rgb(255 255 255 / 1), 0 2px 4px rgb(30 40 90 / 0.06), 0 22px 40px -18px rgb(30 40 90 / 0.42)`): a lifted row, a hovered raised button.
- **Float** (`inset 0 1px 0 rgb(255 255 255 / 1), 0 4px 10px -2px rgb(30 40 90 / 0.1), 0 30px 60px -20px rgb(30 40 90 / 0.45)`): menus, tooltips, the command palette, the filter sheet.
- **Control** (`inset 0 1px 0 rgb(255 255 255 / 0.9), 0 1px 2px rgb(30 40 90 / 0.08), 0 6px 14px -8px rgb(30 40 90 / 0.3)`): raised buttons at rest, hovered fields and list items, kbd keys.
- **Segment** (`0 1px 2px rgb(30 40 90 / 0.1), 0 6px 16px -8px rgb(30 40 90 / 0.45)`): the raised choice in a segmented control.
- **Ink button** (`0 1px 2px rgb(14 18 32 / 0.2), 0 10px 20px -10px rgb(14 18 32 / 0.55)`): the primary ink button only.

### Motion
- **Travel** (cubic-bezier(.2,.9,.2,1)): pane arrival, tilt, colour and shadow changes, sheet and fade-ins. Settles without overshoot.
- **Lift** (cubic-bezier(.16,1,.3,1)): row and button lifts, the switch thumb, popovers. Fast expo-out, like something light picked off a table.
- **Pane arrival** (900ms travel): from 28px down, 96.5% scale, 8px blur, transparent, to in place; staggered 0, 90 and 180ms. Fill backwards only, so no pane keeps a filter that would trap its menus.
- **Row lift** (500ms lift): translateZ(22px) and up 4px under 900px perspective; 120ms press back to 8px.
- **Row rise on phones**: below 64rem, where supported, each row rises from 28px, 96% scale and 35% opacity as it scrolls into view.

### Named Rules
**The One Entrance Rule.** A view change has one entrance. The old view fades out over 220ms; the new root does not animate; the panes arrive. Never stack a root zoom on top of pane arrival.

**The Lift Is Earned Rule.** Rows lie flush in their pane with hairlines between them and come off the pane only on hover, focus-visible, j/k selection, or while their detail is open.

**The Tilt Is Wide, the Parallax Is Fine Rule.** Side-pane tilt applies to every pointer at 64rem and wider; parallax needs a fine pointer. Under reduced motion there is no tilt, no parallax, no travel, and view transitions are skipped.

## Shapes

Soft, concentric rounding: the larger and further back a piece of glass, the rounder its corners. Panes are 28px, lifted rows 18px, floating surfaces 16px, segment tracks 14px, controls and list items 12px, segment choices 10px, the focus outline 6px. Meter segments are 1px-rounded upright bars; dots, the switch, the round arrow button and skeleton bars are full pills. Borders are 1px white at 72 to 95% alpha on glass, never a dark outline. The top bar and command palette use slightly smaller pane radii so their corners stay concentric with their padding.

## Components

### Buttons
Raised glass that rises on hover and settles on press.
- **Shape:** gently curved (12px).
- **Raised:** inset glass fill, white rim, control shadow, 13px semibold slate label, 7px by 14px padding. Hover goes to paper, lifts 1px, takes the lift shadow; press scales to 98%.
- **Pressed / current:** ink fill with paper text (current page number, Filters toggle with filters applied, chosen company chip on phones).
- **Primary:** ink fill, paper text, bold, ink shadow; used for the single closing action (Done on the filter sheet, 404 and error recovery).
- **Quiet action:** 12px semibold mist text that underlines on hover, for low-stakes actions such as mark all read.
- **Disabled:** 45% opacity, no shadow.

### Segmented control
A recess with the choice raised out of it: sunk track (14px, 4px padding, faint inner shadow), transparent items (10px) that take a half-white wash on hover, and a paper-white raised item with the segment shadow for the current one. Used for section nav, range, sort and mode. A stacked variant serves the narrow filters rail so labels never wrap mid-word.

### Chips
- **Status chip:** a 7px round dot in currentColor plus a 12px bold uppercase label. The must-read chip pairs a sunrise dot with signal text.
- **Filter chip:** a lane-wash field holding the active filter's name and a close mark; clicking removes it.

### Cards / Containers
- **Pane:** the one container. 28px corners, glass fill, 26px blur, white rim border, pane shadow. Never nested inside another pane.
- **Floating surface:** denser glass (90% white, 24px blur, float shadow, 16px corners) for menus, tooltips, the command palette and the filter sheet. Pops in over 320ms from 96% scale and 4px up.

### Inputs / Fields
- **Dropdown field:** a frosted well (inset fill, white rim, 12px). Hover brightens and takes the control shadow; a chosen value tints it lane-wash with lane-ink text and a lane border.
- **Search field:** a frosted well with a faint inner shadow and a leading 13px search mark. Focus turns it paper, with a lane border and a 3px lane ring at 14%.
- **Switch:** a 44 by 26px pill, sunk when off, sunrise when on, its white thumb springing across over 420ms.

### Navigation
A floating glass pill holding the wordmark (21px extrabold Hanken Grotesk), the section segmented control and quiet status labels (last run, archive size) that appear as width allows. Below 64rem the nav takes its own scrolling row inside the pill. A stale or lagging data notice appears as a hairline-separated line under it: sunrise dot, signal-ink text.

### Story row (signature)
A flush row inside the forward pane: importance meter (five upright bars, the filled ones ink-3, ink-2 at three or more, signal at five), optional must-read chip, company and momentum labels; then the headline; then the summary; then source, date in mono and tags split by a short vertical hairline. On a phone the meta line stays on one line and fades out at its right edge. Read rows drop their headline to mist ink and gain a "read" label. On hover, focus or j/k the row lifts into a glass strip.

### Signal pane
"Today's signal" figures as label and value pairs divided by hairlines (the must-read count in signal), then "Companies in range" as selectable rows with a lane bar on a sunk track and a mono count; selecting one turns the row lane-wash. Below 80rem the same figures collapse to a single row of small glass pills inside the forward pane.

## Do's and Don'ts

### Do:
- **Do** put every piece of content on a pane or floating surface; the dawn room stays behind glass.
- **Do** use signal and sunrise only for must-read stories and urgency, and show routine active states with a raised white segment, lane-wash, or an ink-filled pressed button.
- **Do** keep rows flush with hairlines at rest and lift them (translateZ 22px, up 4px, lift shadow) only on hover, focus-visible, j/k or open.
- **Do** tint every shadow from shadow-tint, stack it, offset it downward, and top it with a 1px white inner rim.
- **Do** run view changes through one entrance: old root fades out over 220ms, panes arrive from depth.
- **Do** tilt side panes at 64rem and wider for every pointer, and reserve parallax for fine pointers.
- **Do** set counts, dates and times in JetBrains Mono with tabular figures, and everything else in Hanken Grotesk.

### Don't:
- **Don't** use coral for a selected tab, a current page, a chosen filter or a hover.
- **Don't** set labels, headings or decorative text in mono.
- **Don't** place an uppercase eyebrow or kicker above a heading; a group label replaces the heading, it never introduces one.
- **Don't** use zero-offset glows, coloured halos or hard offset shadows; depth comes from soft, downward, blue-grey casts.
- **Don't** stack a root zoom or cross-fade on top of pane arrival, and don't leave a forwards-filled filter on a pane.
- **Don't** nest a pane inside a pane or fill a control with a dawn colour.
- **Don't** animate tilt, parallax, travel or row rise under reduced motion.
