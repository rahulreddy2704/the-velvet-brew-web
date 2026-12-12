# Section spec — The Velvet Brew

Build top to bottom. One component per row in `src/components/`. Content comes from `src/data/site.ts`.

| # | Component | What it must do |
|---|-----------|-----------------|
| — | `Nav.astro` | Floating oat-glass pill: "VB" monogram · links · live **Open now / Opens 8 AM** badge (Asia/Kolkata) · "Save a table". Mobile: full-screen oat overlay; Esc/link closes; focus trapped. |
| 000 | `Hero.astro` | Full-bleed `hero-cafe.jpg` with soft warm overlay and subtle film grain. Headline with italic "slow", lines rising slowly on load. CTAs. Small "Scroll to slow down ↓" cue. Concept badge. |
| 001 | `Story.astro` | Eyebrow `001 • A place to pause`. Word-by-word reveal statement, then `feature-interior.jpg` full-width in a rounded panel with parallax. Three stat counters; caption "Figures are illustrative". |
| 002 | `Menu.astro` | Eyebrow `002 • The menu`. Pill tabs (Coffee / Not coffee / Fresh from the oven / Brunch) with a sliding highlight; tab image crossfades. Dietary filter chips (V, VG, GF). Each item: name, signature badge, description, tags, price "₹260". `menuNote` under the list. |
| 003 | `Beans.astro` | **Espresso (dark) section with grain.** Eyebrow `003 • Our beans`. `beans.jpg`, headline, body, four region cards (name, state, tasting notes) and the `note`. Plus a **Brew-ratio calculator**: grams slider + ratio chips (1:15/16/17) → water in ml and a suggested brew time; formula water = grams × ratio. |
| 004 | `Space.astro` | Eyebrow `004 • The space`. Overlapping images with parallax, headline, body, amenities as rounded chips with small icons. |
| 005 | `Workshops.astro` | Eyebrow `005 • Workshops`. Three cards (image, title, when, length, seats, ₹ price, illustrative) with "Ask about the next date" → WhatsApp prefilled with workshop name. |
| 006 | `Reviews.astro` | Eyebrow `006 • Kind words`. Horizontal drag/scroll cards; label "Illustrative guest reviews". |
| 007 | `Reserve.astro` | Eyebrow `007 • Save a table`. Over `reserve-table.jpg` with overlay: form (date — no past dates, time chips, guests 1–12, seating preference, name, phone, note). Validation inline. Submit via `fetch` to `PUBLIC_FORM_ENDPOINT` if set, else WhatsApp with formatted message. Success state. |
| 008 | `Visit.astro` | Eyebrow `008 • Visit us`. Address, hours, kitchen hours, live open/closed badge, phone, email, directions, Instagram. |
| 009 | `Faq.astro` | Eyebrow `009 • Good to know`. Numbered `<details>` accordion. |
| — | `Footer.astro` | Big "The Velvet Brew" wordmark, links, "Back to top", concept note, "Website by Smanv Info Tech", © year. |

## Quality bar
- Mobile first; test at 360, 390, 768, 1024, 1280, 1440
- No text under 12px; AA contrast (`text-caramel-dark` for caramel text on oat)
- Every image via `astro:assets` `<Image>`; hero eager, rest lazy
- Keyboard-usable tabs, filters, slider, carousel, accordion, form, menu, with correct ARIA
- Motion soft and slow; off under reduced motion
- Lighthouse mobile ≥ 90 in all four categories
