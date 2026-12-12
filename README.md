# The Velvet Brew — landing page

A landing page for The Velvet Brew, a fictional specialty café and kitchen in Jubilee Hills, Hyderabad. Concept brand built by **Smanv Info Tech** as portfolio work.
Astro 7 + Tailwind 4 + GSAP/Lenis, static output, deployed on Vercel.

## 1. Open and run (Windows, VS Code)

```powershell
cd "C:\Users\apurr\Desktop\Dr. Sam Projects\the-velvet-brew-web"
code .
```

In the VS Code terminal:

```powershell
npm install        # first time only
npm run images     # downloads the photos into src/assets/images
npm run dev        # http://localhost:4321
```

Then open Claude Code and paste **Prompt 1** from `PROMPT.md`.

## 2. Project map

| Path | What it is |
|------|------------|
| `CLAUDE.md` | Rules and context Claude Code reads automatically |
| `PROMPT.md` | Kick-off prompt + optional phase prompts |
| `docs/section-spec.md` | Every section to build, in order, with behaviour |
| `docs/design-direction.md` | Palette, type, motion, and what we take from getsync.si |
| `docs/audit.md` | Problems in the original draft |
| `src/data/site.ts` | All page content |
| `src/data/images.json` | Photo list (from the original draft + added) |
| `src/styles/global.css` | Design tokens |
| `reference/original-draft/` | The ChatGPT version, for reference only |

### Running tests and choosing the port

`npm run build && npm test` builds the site, starts `astro preview` and runs Playwright against it.

- **Default port 4327.** If it is busy, the run picks the next free port (4328, 4329, …) and prints a line saying which one it used.
- **`PW_PORT=<port>` (1024–65535) pins the port.** If that port is busy the run stops with an error. It never attaches to a server it did not start.
- The chosen port is resolved once, so the preview server, the test URL and all workers agree.

```bash
PW_PORT=4400 npm test    # bash
$env:PW_PORT=4400; npm test   # PowerShell
```

## 3. Push to GitHub (your personal account)

```powershell
git init
git add .
git commit -m "Initial scaffold"
gh repo create the-velvet-brew-web --public --source . --push
```

## 4. Deploy on the client's Vercel account

Vercel only auto-deploys commits from a **private** repo when the commit author belongs to the Vercel account/team; on the free Hobby plan that means only the account owner. So either:

- **A. Public repo + client's Vercel (simplest):** Vercel → *Add New → Project* → *Import Git Repository* → paste the public repo URL → Framework *Astro* (auto-detected) → Deploy.
- **B. Client's Vercel on Pro:** the client invites you to their team; then import the private repo.

### Environment variables

Set these in Vercel: *Project → Settings → Environment Variables* (Production and Preview), then redeploy. None are secret; they are baked into the static build.

| Variable | Required | What it does |
|---|---|---|
| `PUBLIC_SITE_URL` | Recommended | Your live origin, e.g. `https://the-velvet-brew-web.vercel.app`. Used for canonical, Open Graph, JSON-LD, robots.txt and the sitemap. If unset, the build falls back to `https://the-velvet-brew-web.vercel.app` (a placeholder; see PLACEHOLDERS.md). |
| `PUBLIC_WHATSAPP_NUMBER` | Yes, for real enquiries | Digits only, with country code, e.g. `919876543210`. Every "WhatsApp" button and the reservation message use it. |
| `PUBLIC_FORM_ENDPOINT` | Optional | A form backend URL (Formspree, Web3Forms or similar). **Unset: the reserve form never sends a request; it opens a prefilled WhatsApp message.** **Set: the form POSTs the request as JSON** (`name`, `phone`, `date`, `time`, `guests`, `seating`, `note`, `message`), and the WhatsApp link stays as a fallback. |

Local development: copy `.env.example` to `.env` and fill in the values. Never commit `.env`.

Vercel's Hobby plan is for personal, non-commercial use; a client's commercial site should be on Pro.

## 5. Content honesty

Everything is illustrative: brand, menu items, prices, sourcing notes, events and reviews, contact details. Keep the labels that say so. Before using this for a real business, replace `src/data/site.ts` with verified data.

Photos: Unsplash (free licence).
