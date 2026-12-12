# Final report: The Velvet Brew

## What is built

All nine sections and the polish work: Nav and Hero, Story, Menu, Beans, Space, Workshops, Reviews, Reserve, Visit, FAQ, and Footer. Also the sitemap, robots.txt, OG image, JSON-LD, canonical URLs and a styled 404. Copy and data are in `src/data/site.ts`, and every invented value is marked `// PLACEHOLDER`.

## Commits (origin/main)

| Commit | Message |
|---|---|
| 35c3e8d | Set up Astro project, tokens, data and image pipeline |
| a8cb0b8 | Add nav with live Kolkata open badge, and hero |
| 9ce8c30 | Add story section: word reveal, parallax panel, counters |
| 9dba9b2 | Add menu: ARIA tabs, dietary filters, live status |
| 2fc4ecb | Add beans section with brew-ratio calculator |
| d4c9cb2 | Add space section: overlapping photos and amenity chips |
| b1cfb5d | Add workshops: three cards with prefilled WhatsApp enquiries |
| 8fe997a | Add reviews: keyboard-scrollable region, illustrative label |
| 1a08196 | Add reserve: WhatsApp-first request form, Kolkata-time rules |
| 0bce395 | Add visit: address, hours, live badge, contact |
| 4f18344 | Add FAQ: native details accordion |
| a7d9738 | Add footer: wordmark, links, concept note, credits |
| 9402012 | Add sitemap, robots, 404, OG image and JSON-LD |
| 6e908a4 | Support no-JS reading and speed up first paint |

Follow-up commit: the OG image tagline fix and the final docs (PLACEHOLDERS.md, DECISIONS.md, FINAL_REPORT.md), listed below.

## Tests

- Last full run, after the no-JS and performance changes: **116 passed, 2 skipped** (desktop and mobile projects). Build: zero errors, zero warnings.
- **Final run method:** `npm test` could not start its own `astro preview` at port 4327, because Astro's preview registry reports another project's process (`maison-spice-web`, PID 42988, port 4330) as already running. That process was not stopped. The final run instead used a static server on port 4340 serving the same `dist/` build, with a temporary copy of the Playwright config (deleted afterwards). The repo's `playwright.config.ts` is unchanged. Re-run `npm test` once that other preview stops to confirm the standard path.
- The 2 skips are intentional: the mobile-menu focus-trap test is desktop-only, and the drag-scroll test is mobile-only.
- The no-JS tests (`tests/no-js.spec.ts`) cover 390px and 1440px with JavaScript disabled: no horizontal scroll, section headings and menu categories readable, the WhatsApp link visible and the form hidden, and the FAQ opening.
- Open-now edge cases ran in both America/New_York and Asia/Kolkata browser timezones.

## Lighthouse (mobile, local `astro preview`)

| Category | Score |
|---|---|
| Performance | **91** (final run) |
| Accessibility | **100** |
| Best practices | **100** |
| SEO | **100** |

Performance is noisy. Earlier runs before the fixes scored 80 and 89; the final one scored 91. One run is not a stable number, so re-run once the site is deployed. Fixes applied: responsive image widths, the inlined stylesheet, and a transform-only hero rise with no blur or fade, so the headline paints at once. Remaining opportunities: the Base script is about 24 KB unused JS, and the menu and Newsreader font files are the largest downloads.

Lighthouse ran from a scratchpad install, not the project, so `package.json` has no extra dependency.

## Visual checks

- 390px (reserve section, JS on): form and phone field fit; no horizontal scroll.
- 1440px (menu, footer, JS on): layout and tokens as designed.
- OG image (1200×630): checked after the tagline fix; the tagline no longer touches the monogram block.
- The no-JS layout at 390px and 1440px was checked by the automated tests only, not by eye.

## Not done / open

- **Photo credits unverified.** All 13 Unsplash photos have `credit: "unchecked"` in `src/data/images.json`. The photo pages could not be matched by ID, so no photographer names were invented. See PLACEHOLDERS.md.
- **Footer agency credit** (`smanvit.com`, "Smanv Info Tech Private Limited") is unconfirmed.
- **Contact, hours, prices, brew times, reviews, workshops and FAQ copy** are all illustrative. PLACEHOLDERS.md lists them.
- **Vercel: unknown.** `vercel.json` is in the repo (Astro framework, `dist` output, immutable cache on `/_astro/`). There is no `.vercel` link directory, so the project is not linked to Vercel in this environment and no deployment was checked. Whether the GitHub repo is connected to Vercel is unknown.
- **`.env.example` untracked.** It was never read, modified or committed, per instruction. The README documents the variables instead.
- **npm audit** reported 4 moderate vulnerabilities at install time. They were not reviewed or fixed. Run `npm audit` before the site goes live.
- **Desktop Lighthouse was not run.** Only mobile was measured, as the brief specified.

## Vercel environment variables

Set these under Project → Settings → Environment Variables (Production and Preview), then redeploy:

| Variable | Required | Value |
|---|---|---|
| `PUBLIC_SITE_URL` | Yes, once a real domain exists | The live origin, e.g. `https://the-velvet-brew-web.vercel.app`. Without it, the build uses a placeholder URL. |
| `PUBLIC_WHATSAPP_NUMBER` | Yes, for real enquiries | Digits only, with country code, e.g. `919876543210`. Without it, the number is a placeholder. |
| `PUBLIC_FORM_ENDPOINT` | Optional | A form backend URL. Unset means the reserve form only opens WhatsApp; set means it also POSTs. |

## Decisions

Every choice made without the owner is in DECISIONS.md (entries 1 to 28).
