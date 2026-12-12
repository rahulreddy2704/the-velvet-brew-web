# The Velvet Brew — project memory for Claude Code

## What this is
A landing page for The Velvet Brew, a fictional specialty café and kitchen in Jubilee Hills, Hyderabad. It is a concept (fictional brand) that **Smanv Info Tech** shows prospective clients as portfolio work, so it must look and feel premium and market-ready. Deployed as a static site on Vercel.

## Stack (already installed and building — do not swap)
- Astro 7 (static output) · Tailwind CSS 4 via `@tailwindcss/vite` · TypeScript
- GSAP 3 + ScrollTrigger and Lenis for motion (`src/scripts/motion.ts`: `data-reveal`, `data-reveal-words`, `data-count`)
- Self-hosted fonts: Newsreader Variable (display) + Figtree Variable (UI) via Fontsource
- Images: `astro:assets` `<Image>` from `src/assets/images/` (sharp)
- Tests: Playwright (`tests/`)
- No backend, database, login or payments. Do not add a UI framework (React/Vue) unless a component truly needs it; vanilla TS in `<script>` tags is preferred.

## Commands
- `npm install` · `npm run dev` (http://localhost:4321) · `npm run build` · `npm run preview`
- `npm run images` downloads photos listed in `src/data/images.json`
- `npm run test:install` once, then `npm test`

## Where things live
- `src/data/site.ts` — ALL copy and structured content. Never hard-code content in components.
- `src/data/images.json` — image manifest (Unsplash IDs → local file names)
- `src/styles/global.css` — design tokens in `@theme`. Use token classes; no raw hex in components.
- `src/components/` — one `.astro` component per section (see `docs/section-spec.md`)
- `src/layouts/Base.astro` — head, SEO, global script
- `docs/` — section spec, design direction, audit of the original draft
- `reference/original-draft/` — the ChatGPT version. Reference only; never import from it.

## Design direction
Benchmark for craft: https://getsync.si (Framer site): floating glass pill nav, numbered eyebrows (`001 • Our story`), oversized serif statements with word-by-word reveal, big rounded cards, bento grids, generous white space, smooth scroll, restrained motion. Do NOT copy its monochrome palette, 3D object, copy or assets.
Here: slow, tactile and cosy. Oat and milk backgrounds with espresso text, caramel accents and a touch of sage. Newsreader serif with italics for warmth, rounded Figtree for UI. Soft grain texture on dark sections, rounded everything, gentle motion that feels like steam rising. Instagram-worthy, never cutesy.

## Rules
1. **Honesty:** brand, menu items, prices, sourcing notes, events and reviews are illustrative. Keep visible labels (concept badge in hero and footer, "illustrative" on prices, figures and quotes). Never invent awards, press logos, certifications or real partner names.
2. **Sourcing:** you may name Indian coffee-growing regions (Chikmagalur, Coorg, Araku Valley, Nilgiris) in general terms, but never name real estates, roasters or suppliers as partners.
3. **Hours logic:** the 'Open now' indicator must calculate in Asia/Kolkata time, not the visitor's local time.
4. **Accessibility:** WCAG 2.1 AA. No text < 12px. Caramel text on oat uses `text-caramel-dark`. Keyboard access and visible focus everywhere. Respect `prefers-reduced-motion`.
5. **Performance:** Lighthouse mobile ≥ 90 on all four. Hero image eager + `fetchpriority="high"`, everything else lazy. No layout shift. Ship minimal JS.
6. **Images:** each photo used once on the page (galleries/quick-views may reuse). Alt text from `images.json`.
7. **Verify before saying done:** `npm run build` with zero errors/warnings, `npm test` passing, and look at the page at 390px and 1440px.
8. **Git:** small commits per section with clear messages. Never commit `.env`.
