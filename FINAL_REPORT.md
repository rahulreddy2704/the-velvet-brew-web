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
| 202b048 | Fix OG tagline overlap; add PLACEHOLDERS, DECISIONS and final report |
| (this commit) | chore: final verification and report |

## Tests

Run with the repo's own `playwright.config.ts`, using the normal path `npm run build && npm test`:

- **Build:** exit 0, zero warnings.
- **Tests: 116 passed, 0 failed, 2 skipped** (desktop and mobile projects). Port 4327 was free, so no fallback port was used.
- The 2 skips are intentional: the mobile-menu focus-trap test is desktop-only, and the drag-scroll test is mobile-only.
- The no-JS tests (`tests/no-js.spec.ts`) cover 390px and 1440px with JavaScript disabled: no horizontal scroll, section headings and menu categories readable, the WhatsApp link visible and the form hidden, and the FAQ opening.
- Open-now edge cases ran in both America/New_York and Asia/Kolkata browser timezones.

Earlier in this session the normal path failed for environment reasons, not site bugs. A busy port 4327 and a port-choice mismatch between the config's main process and its workers sent tests to a different port from the server. Both are fixed; see DECISIONS.md entry 29.

## Port handling

- `PW_PORT` sets the Playwright port. The default is 4327.
- If the default is busy, the run picks the next free port and prints which one it used.
- If `PW_PORT` is set and busy, the run stops with an error. It never attaches to a foreign server.
- Documented in README.md, "Running tests and choosing the port".

## Lighthouse (mobile, local `astro preview`)

Local only, variable between runs, and must be re-checked on the deployed site.

| Category | Score (final run) |
|---|---|
| Performance | 91 (across runs: 80, 89, 89, 91) |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

Fixes applied between runs: responsive image widths, the inlined stylesheet, and a transform-only hero rise with no blur or fade. Remaining opportunities: about 24 KB of unused JavaScript in the Base script, and the menu and Newsreader font files are the largest downloads. Lighthouse ran from a scratchpad install, not the project, so `package.json` has no extra dependency. Desktop Lighthouse was not run.

## npm audit

`npm audit` reported 4 moderate advisories. None were fixed.

| Package | Advisory | Dependency type | Fix | Status |
|---|---|---|---|---|
| `astro` (direct, 7.5.1) | Affected through `svgo` → `css-select` → `css-what` | Build time only | None without a major bump | Unfixed |
| `svgo` 4.1.0 | Same chain | Build time only | Latest is 4.1.0, still pins `css-what@^7` | Unfixed |
| `css-select` 6.0.0 | Same chain | Build time only | Latest 7.0.0 needs `css-what@^8`, a major bump | Unfixed |
| `css-what` 7.0.0 | Three advisories (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff), fixed in 8.1.0 | Build time only | `css-what@8.1.0`: a major bump of a transitive package | Unfixed |

Why these are left: npm's suggested fix is `astro@5.15.9`, a major downgrade from the project's Astro 7, so it is not applied. The `css-what@8.x` fix would be an override across a major version of a transitive package, which the brief excludes. The packages run only during `astro build` and `astro dev`, on our own static inputs; none ship to the browser. The deployed output is static HTML, CSS and JS. Re-run `npm audit` when Astro publishes a release that pulls a fixed `css-what`.

## Visual checks

- 390px (reserve section, JS on): form and phone field fit.
- 1440px (menu, footer, JS on): layout as designed.
- OG image (1200×630): checked after the tagline fix; the tagline no longer touches the monogram block.
- The no-JS layout at 390px and 1440px was checked by automated tests only, not by eye.

## Open items and placeholders

- **Vercel: not linked and not verified.** `vercel.json` is in the repo (Astro framework, `dist` output, immutable cache on `/_astro/`). There is no `.vercel` directory, so the project is not linked to Vercel from here, and no deployment was checked.
- **Photo credits: unchecked.** All 13 Unsplash photos have `credit: "unchecked"` in `src/data/images.json`. No photographer names were invented. See PLACEHOLDERS.md.
- **Footer agency credit** (`smanvit.com`, "Smanv Info Tech Private Limited") is unconfirmed.
- **Contact, hours, prices, brew times, reviews, workshops and FAQ copy** are illustrative. PLACEHOLDERS.md lists them.
- **`.env.example` untracked.** It was never read, modified or committed, per instruction. The README documents the variables instead.
- **Process incident.** A PID stopped earlier in this session may have belonged to another project. It is recorded as an error in DECISIONS.md entry 29.

## Owner to-do before launch

1. Link the repo in Vercel (Add New → Project → import this GitHub repo). Confirm the build runs and the deployment succeeds.
2. Set the Vercel environment variables (below) for Production and Preview, then redeploy.
3. Replace everything listed in PLACEHOLDERS.md, or confirm it is fine to show as illustrative.
4. Verify each photo's photographer and licence on Unsplash, record it in `src/data/images.json`, and update the footer credit.
5. Re-run Lighthouse (mobile) on the live URL and confirm all four categories are at or above 90.
6. Run `npm audit` again and review the `css-what` chain once a fixed Astro release exists.

## Vercel environment variables

Set these under Project → Settings → Environment Variables (Production and Preview), then redeploy:

| Variable | Required | Value |
|---|---|---|
| `PUBLIC_SITE_URL` | Yes, once a real domain exists | The live origin, e.g. `https://the-velvet-brew-web.vercel.app`. Without it, the build uses a placeholder URL. |
| `PUBLIC_WHATSAPP_NUMBER` | Yes, for real enquiries | Digits only, with country code, e.g. `919876543210`. Without it, the number is a placeholder. |
| `PUBLIC_FORM_ENDPOINT` | Optional | A form backend URL. Unset means the reserve form only opens WhatsApp; set means it also POSTs. |

## Decisions

Every choice made without the owner is in DECISIONS.md (entries 1 to 30, plus the error entry).
