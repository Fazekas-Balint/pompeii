# Pompeii — The last day, 24 August, AD 79

**Industry:** Cultural / museum / documentary — a cinematic scroll narrative of the eruption of Vesuvius, hour by hour.

Eight timeline sections that take the reader from a Tuesday breakfast in the
forum through the pyroclastic surge that ended the city at seven in the evening.
The page palette darkens on scroll — dawn cream → amber noon → ember eruption →
ash night → bone morning — while an R3F particle system thickens the ashfall as
the reader enters the eruption chapters. Includes the Pliny the Younger primary
source with a character-by-character typewriter reveal, six plaster casts with
archaeological context, three artefacts, and a full colophon.

## Quick start

```bash
npm install
npm run dev   # http://localhost:5183
```

## Stack

- Vite 6 + React 18 (paired with R3F v8 for maximum stability, following the Lumos setup)
- Tailwind CSS v4 with `@theme` tokens
- **GSAP 3 + ScrollTrigger** — pinned hour sections + scroll-progress feeds
- **Lenis** smooth scroll wired into GSAP\'s ticker
- **React Three Fiber + three** — the ash particle system (2,500-particle points geometry)
- **Framer Motion** — entrance staggers, image reveals, ember pulse
- Cormorant Garamond (display + italic) + Inter (body) + JetBrains Mono (clocks, source URLs)

## Design language

- **Ash canvas** `#1c1917` warm near-black; two elevated surfaces at `#2a2622` and `#3a3530`
- **Bone ink** `#e6dfd2` — cream body type
- **Ember accent** `#dc4a2a` — Vesuvius red; used for eyebrows, clock digits, hotspots, and every italic pull-word
- **Amber** and **cream** used ONLY in the early-hour tint variables — the palette darkens on scroll and stays dark

The whole scroll experience is orchestrated by a single CSS custom property `--day-tint`:

```ts
useDayTint(): interpolates window.__pompeiiProgress → RGB blend of 8 hour tints
             → sets --day-tint on the root element every frame
```

Tokens live in [`src/index.css`](./src/index.css).

## Page structure

1. **Nav** — thin ash bar with live time indicator that ticks forward through the day as the reader scrolls; "sensitive imagery" warning chip on the hero
2. **Hero** — full-viewport fresco parallax + huge Cormorant italic "The *last day* of Pompeii."
3. **06:00 — Dawn** — the market opens
4. **10:00 — Morning** — a small tremor, nobody is alarmed
5. **13:00 — Early afternoon** — the column rises, Vesuvius plume seen from 20 miles
6. **14:30 — Afternoon** — ashfall reaches Pompeii, R3F particle intensity begins
7. **16:00 — Nightfall at noon** — darkness, torches, deep ember
8. **19:00 — Evening** — the pyroclastic surge kills, particle system at 100%
9. **Pliny the Younger letter** — character-by-character typewriter reveal of the primary source in a bordered blockquote, with attribution
10. **25 August · Dawn** — silence, ash covers everything
11. **1748 · Rediscovery** — the Bourbon canal workmen find a wall
12. **Plaster casts** — 6-card gallery with archaeological context per cast (posture + where found + story)
13. **Artefacts** — 3 deep-dives (graffito, carbonised loaves, Herculaneum jewellery hoard) with a "why it matters" pitch each
14. **Colophon** — 6-book further-reading + 5 museum open-access citations + a closing "Requiescant in pace."

## Signature interactions

- **Ash particle system in R3F** — 2,500 points on a bufferGeometry, wind velocity and opacity driven by the scroll-derived "eruption curve" (a bell centred on progress 0.55). Fully in `useFrame` for smooth 60fps.
- **Scroll-driven palette darkening** — `useDayTint()` reads `window.__pompeiiProgress` each frame and interpolates 8 hour tints into a single CSS variable. Every section\'s background picks this up automatically.
- **Live time indicator in the nav** — reads the same scroll progress and displays the current hour\'s clock (06:00 → 10:00 → 13:00 → 14:30 → 16:00 → 19:00 → 06:00 → 1748). Feels like the reader is *inside* the day.
- **Pliny typewriter** — 6 characters per animation frame (~840 chars/sec), pause blink between words, ember caret. When the reader first enters the section, IntersectionObserver kicks it off.
- **Image desaturation on ember rise** — hour sections apply `filter: saturate(...) brightness(...)` to their plate images, scaled by the hour\'s `emberIntensity`. The city visually cools as the ash arrives.
- **Ember pulse** in hours ≥30% intensity — a small red dot pulses beside "Ash intensity · X%"

## Data

- **8 hours** in [`src/data/timeline.ts`](./src/data/timeline.ts) with clock, chapter, lede, body, tint, and ember intensity
- **6 plaster casts** with archaeological location + posture + context
- **3 artefacts** (graffito, loaves, jewellery hoard)
- **Pliny 6.16 extract** in [`src/data/pliny.ts`](./src/data/pliny.ts), Radice translation

## Deploy

```bash
npm run build
npm run preview
```

Vercel-ready. Bundle: 1.25 MB minified / 370 kB gzip — comparable to Lumos, expected for a piece that ships GSAP + R3F + Three + Framer + Lenis + React.

## What this project demonstrates

- **Cinematic scroll narrative at a museum register** — the darkening palette, the ash particle system, and the Pliny typewriter together make the eruption feel present. Not a "scroll experience" — an editorial artefact.
- **R3F used sparingly and specifically** — one particle system, one intensity signal from scroll. Not a "3D showcase". The particles are doing a job the CSS/DOM can\'t do.
- **Primary-source respect** — Pliny\'s account is quoted verbatim, translated by Radice, with full attribution. Every plaster cast has its find spot. Every artefact has an argument for why it matters.
- **Content sensitivity** — the sensitive-imagery warning chip appears in the hero; the plaster casts use "posture" as a neutral term; the closing Latin line is a requiescant, not a triumph.

## Companion pieces

Part of the "historical scroll narrative" three-piece set with `hellas/` (broad civilisational overview) and `ww2/` (six-year documentary breadth). Where Hellas is long-lens and Ww2 is long-arc, Pompeii is *single-day cinematic drama* — the emotional apex of the trilogy.

## Inspiration

- [snowfallwashingtonpost.com](https://www.nytimes.com/projects/2012/snow-fall) — long-form scroll ur-example
- [pudding.cool](https://pudding.cool) — data-driven cinematic scroll
- [pompeiisites.org](http://pompeiisites.org) — the official excavation site
- Mary Beard, *Pompeii · The Life of a Roman Town* (2008) — the standard scholarly reference
- Andrew Wallace-Hadrill, *Herculaneum · Past and Future* (2011) — for the physics of the pyroclastic surge

## Sensitivity note

This project handles historical trauma. Design choices:
- The sensitive-imagery chip appears in the hero
- Plaster cast photos are lightly desaturated and set behind a subtle sepia to reduce shock
- Text uses "posture" and "found" rather than dramatised language
- The Latin close (*Requiescant in pace*) is a request, not a period
