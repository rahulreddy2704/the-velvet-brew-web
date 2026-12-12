# Decisions

Calls made without the owner present. Each one can be reversed; the reason is given so it can be overruled.

1. **Deploy target: Vercel, no base path.** The README, `vercel.json` and CLAUDE.md already name Vercel. A GitHub Pages workflow was not added.
2. **Site URL fallback.** `astro.config.mjs` uses `PUBLIC_SITE_URL` when set, else `https://the-velvet-brew-web.vercel.app`. That fallback is a placeholder (PLACEHOLDERS.md). Canonical, OG, JSON-LD and sitemap all derive from `site`, so they are absolute with no env vars set.
3. **Reservation: WhatsApp is the primary path.** `PUBLIC_FORM_ENDPOINT` is optional. Unset, the form never POSTs; it opens the WhatsApp message. Set, it POSTs the request as JSON and also offers the WhatsApp link.
4. **Dietary filters use AND.** A dish shows only if it carries every selected tag. Filters apply to the visible tab only.
5. **Brew calculator.** Water = grams × ratio (20 g at 1:16 = 320 ml). The brew time comes from `brewCalc.brewTime` in `site.ts` and is a placeholder.
6. **Image credits not verified.** Unsplash photo pages are not resolvable by ID, and web search could not match any of the 13 IDs to a photographer. No names were invented. Footer credits say "Photos: Unsplash (Unsplash Licence)". Unchecked photos are listed in PLACEHOLDERS.md.
7. **`.env.example` untouched.** It was never read, modified or committed. The README documents the two env vars.
8. **Footer credit kept as placeholder.** The owner left it blank, so `smanvit.com` stays and is flagged.
9. **Playwright port 4327, `reuseExistingServer: false`.** Port 4321 belongs to another local project (`aurum-luxe-web`). That process was not touched.
10. **Playwright `reducedMotion: 'reduce'`** in the test config, so tests and captures never catch mid-animation states.
11. **Nav and Hero committed together** (`a8cb0b8`). The existing h1 smoke test needs the hero; a Nav-only commit would have failed.
12. **Menu tab indicator is JS-only.** Without JS the selected tab is filled in CSS, so the selection stays visible.
13. **Sitemap pinned to `@astrojs/sitemap@3.7.8`.** It declares no peer constraints, so `npm ls` is clean with no `--force` or `--legacy-peer-deps`. The build emits `sitemap-index.xml`.
14. **No-JS menu shows every category stacked.** Each panel has its own heading and the tablist and filters are hidden. Panels use a `data-active` attribute, not `hidden`, because Tailwind's preflight forces `[hidden]` to `display:none !important`, and a layered or unlayered override cannot beat it.
15. **Booking window is 60 days ahead**, from Kolkata today. Dates are formatted en-GB ("Mon, 14 Dec 2026"); en-IN produced a format the message check did not accept.
16. **Reviews keyboard: arrow keys move one card.** Native scroll steps were cancelled by `scroll-snap-type: mandatory` on mobile.
17. **OG image is generated, not designed.** `scripts/make-og.mjs` builds `public/og-image.png` (1200×630) with sharp from an SVG that uses the brand tokens and system fonts (Georgia, Arial). Regenerate it with the script after any copy or token change.
18. **JSON-LD and canonical come from `Astro.site`.** The `CafeOrCoffeeShop` block lists the menu, the opening hours (08:00–22:00) and the INR offers. `sameAs` is only emitted for https links, so the `#` Instagram placeholder is never emitted.
19. **404 links to home and the first two nav items**, built with `base` so it works if a base path is ever added.
20. **`robots.txt` is an endpoint** (`src/pages/robots.txt.ts`) that points at `sitemap-index.xml` on the site URL.
21. **Back to top is `href="#"`**. Simple and keyboard-safe; it does not need the Lenis scroll hook.
22. **Footer year comes from build time.** A static site has no runtime clock, so the copyright year is the year the site was last built.
23. **Responsive images.** Every `<Image>` has `widths={[480, 800, 1200]}`. Lighthouse flagged about 430 KB of wasted bytes on mobile.
24. **Stylesheet inlined** (`build.inlineStylesheets: 'always'`). The CSS is small and was render-blocking (about 900 ms in Lighthouse's simulation).
25. **Hero rise has no blur and no fade.** `rise` moves the text up 24px but starts fully visible. The blur and fade delayed LCP to 4.6 s on the headline. Motion is kept; the paint is not delayed.
26. **Lighthouse was run from a scratchpad install, not the project.** `lighthouse@12` lives outside the repo, so `package.json` gains no dev dependency. It uses the Playwright Chromium binary through `CHROME_PATH`.
27. **Intermediate commits were built from a subset of `index.astro`.** Commits for Workshops, Reviews, Reserve, Visit and FAQ each carry a partial page, so their tree was not tested alone. Only the final tree (`6e908a4`) was fully built and tested (116 passed, 2 skipped).
28. **Image credits are recorded as `credit: "unchecked"` per photo** in `src/data/images.json`. Real photographer names are not invented. Each entry must be replaced with a verified credit or the photo removed (PLACEHOLDERS.md).
