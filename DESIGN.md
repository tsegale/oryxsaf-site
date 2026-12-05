# OryxSAF Energy — Design System & Art Direction (`DESIGN.md`)

## Concept Card
- **Idea:** An engineering monograph tracing Namibian sunlight, coastal wind, and invasive savannah bush step-by-step into drop-in ASTM D7566 sustainable aviation fuel.
- **Metaphor:** Aviation flight instrumentation & process-engineering test bench — daylight clarity, precision rulework, calibrated gauges, and real Southern African infrastructure photography.
- **Signature Moment:** `Fig 01 — PBtL Synthesis Rig` (`src/components/iso/PBtLAnatomyFigure.tsx`), an interactive isometric 55-part machined test rig built with the Anatomy kit where selecting Gasification, Green H₂ Integration, or Fischer-Tropsch Synthesis physically drives the metering plunger, sweeps the radial dial gauge needle, and updates calibrated thermodynamic readouts.
- **Emotion:** Institutional authority, sunlit Namibian clarity, and verifiable industrial precision in the first 3 seconds.
- **Motion Verb:** *"Settle like calibrated flight instrumentation"* — exponential ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`), directional arrow glides, hairline underline draws, calm live dial-needle sweep, zero bouncy springs, zero scroll-triggered card fade-ins.
- **Screenshot Frame:** The `100vh` ascending widebody airliner hero on `/` and the live isometric `Fig 01 — PBtL Synthesis Rig` on `/technology/`.

## Art Direction System
- **Palette (extracted directly from the official OryxSAF Energy logo):**
  - `ground`: `#FFFFFF` (daylight primary canvas)
  - `surface`: `#F6F7F5` (warm Namibian mineral paper)
  - `inverse`: `#042141` (Deep Corporate Navy) / `#021329` (Midnight Navy closing band)
  - `ink`: `#042141` (display) / `#162638` (body copy, >13:1 on white)
  - `muted`: `#455568` (secondary metadata, >6.8:1 on white)
  - `accent-gold`: `#CA9238` (Desert Gold primary actions) / `#7D5615` (AAA bronze-gold ink on light) / `#DAA752` (luminous gold on navy)
  - `accent-green`: `#3D8348` (Vibrant Logo Green sustainability & regeneration indicators) / `#245B32` (AAA green ink on light) / `#72C96F` (green on navy)
- **Typography:**
  - Display: `Instrument Sans` (`500`, `600`, `700`), negative tracking `-0.025em` to `-0.035em`, balanced line wraps (`text-wrap: balance`).
  - Body: `DM Sans` (`400`, `500`, `600`), `16px`–`18px`, `1.55`–`1.66` leading, `65–72ch` measure.
  - Instrument / Data: `IBM Plex Mono` (`400`, `500`, `600`), strictly for tabular engineering figures, standards (`ASTM D7566`, `EN15940`, `EP4`), and dial readouts.
- **Craft Floor Rules Applied (`impeccable` + `design-taste-frontend` + `awwwards`):**
  - Zero kickers or eyebrows above headings — headings carry their own hierarchy directly.
  - Zero captions, overlays, or map coordinates on photography; credits live in one closing footer line.
  - Zero one-sided accent bars on cards; elevation declared cleanly via crisp hairline borders.
  - Strictly two button styles (`.btn-primary` Desert Gold + `.btn-secondary` Deep Corporate Navy) with directional arrow glides and tactile press states.
  - Custom themed browser surfaces (selection, caret, scrollbar, high-contrast `:focus-visible` rings, underlined inline links with `text-underline-offset`).
  - Designed `404.html` recovery page + full 5-page MPA architecture (`index.html`, `technology/`, `products/`, `esg/`, `investors/`).
- **Idle Motion Decision:** Live calibrated dial-needle tour on `Fig 01` (`PBtL Synthesis Rig`) and subtle horizon indicator breath on the hero; automatically pauses offscreen and rests completely still under `prefers-reduced-motion: reduce`.
