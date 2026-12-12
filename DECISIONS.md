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
