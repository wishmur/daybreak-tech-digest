---
version: 1
slug: "src-routes-index-tsx"
primary_target: "src/routes/index.tsx"
related_targets: ["src/components/digest/Analysis.tsx","src/routes/archive.tsx","src/routes/how-it-works.tsx","src/components/digest/Chrome.tsx","src/components/digest/Filters.tsx","src/components/digest/Story.tsx"]
---

## Scope

Full product, one pass: Brief (`src/routes/index.tsx`), shared Chrome/Filters/Story/Brief/Layout components, Companies/Who appears together/Trends (`Analysis.tsx`), Archive, How it works, command palette, 404/error. Operate-led, Read-supporting. Replaces the Strip Board world; the user called it flat, editorial and sad and asked for depth, shadows, 3D feeling and transitions.

## Audience, job, constraints

A product manager catching up once a day, also read by engineers and hiring managers as a craft piece. Preserve every function, route, filter, URL/localStorage state, keyboard shortcut, read state, honest copy, accessibility and responsive behaviour.

## Direction contract

THESIS: The brief floats as frosted panes at real depth in a dawn-lit room, and what you focus comes toward you. Refuses the flat editorial page and the dark card-grid SaaS default.
OWN-WORLD: Sunrise gradient room (#FCE6D6 → #F3DAE6 → #D9DAF5 → #BCD0F5) with slow drifting light blobs; white frosted panes (blur 26px, rim highlight, layered soft blue-grey shadows, 28px radius); ink #0E1220, coral signal only for must-read/active, blue lane for filter-active. Hanken Grotesk throughout, JetBrains Mono for data.
STORY: The reader sees today's summary in the forward pane, scans lifted story rows, narrows with the recessed filter pane, and checks who is in the news in the angled companies pane.
FIRST VIEWPORT: Floating glass nav pill; three panes on desktop: filters angled back left, brief + stories forward centre, signal + companies angled back right; pointer parallax shifts depth. Mobile: one forward pane, filters in a glass sheet.
FORM: Spatial Panes, rank 1 of 7 on my ordered list (user chose it from live previews), seed key 28afc769.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Signature interaction and motion

Panes arrive from depth on load and on every view switch (view transition: old view recedes and blurs, new view comes forward). Story rows lift toward the reader on hover/focus/j-k. One curve family: cubic-bezier(.2,.9,.2,1) for travel, a fast expo-out settle for lifts. Reduced motion: no parallax, no travel.
