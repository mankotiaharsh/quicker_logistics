# Quicker Logistics Inc — Website

Website for Quicker Logistics Inc, a cross-border trucking company (Canada ⇄ USA) hauling freight, machinery, lumber, wide/oversize and specialized shipments since 2018.

Built with React 18 + TypeScript + Vite.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

## Project structure

```
src/
├── data/site.ts            ← ALL content: company info, contact, services, stats, FAQ, images
├── router.tsx              ← tiny typed client-side router (hash URLs, no deps)
├── App.tsx                 ← route table
├── components/
│   ├── Header.tsx          ← top bar, sticky header, dropdown nav, mobile drawer
│   ├── Footer.tsx
│   ├── Sections.tsx        ← reusable page sections
│   └── Icons.tsx           ← inline SVG icons
├── pages/
│   ├── Home.tsx
│   ├── ServicePage.tsx     ← template used by all service pages
│   ├── Contact.tsx         ← contact details page (also used for "Send a Resume")
│   └── InnerPages.tsx      ← Services, About, Drive With Us, FAQ, legal, 404
└── styles/global.css
public/images/              ← photos and flags (sources in public/images/CREDITS.md)
public/_headers             ← Cloudflare caching + security headers (copied into dist/)
wrangler.jsonc              ← Cloudflare Workers config: serves dist/ as static assets
```

## Routes

Routes use hash URLs (e.g. `/#/contact`), so every page is served by `index.html` and refreshes work on any static host.

`/`, `/services`, `/freight-hauling`, `/machinery-transportation`, `/lumber-hauling`,
`/wide-oversize-shipments`, `/specialized-shipments`, `/about`, `/drive-with-us`, `/faq`,
`/contact`, `/send-a-resume`, `/privacy-policy`.

## Editing content

Change text, services, phone number and images in `src/data/site.ts`.
To use your own photos, replace the files in `public/images/` keeping the same names.

## Contact page

There is no contact form. The Contact and Send a Resume pages show the phone number, email and office address
(with map and directions). All of these come from `contact` in `src/data/site.ts`; set the email address in the
`email` constant there. While it is empty, the email is simply hidden.

## Deployment

- **Hosting:** Cloudflare Workers (static assets only, no Worker script), connected to this GitHub repo with Workers Builds.
  No GitHub Action is used.
- **Config:** `wrangler.jsonc` names the project `quicker-logistics` (must match the Cloudflare project name) and serves
  `./dist` as static assets with `not_found_handling: "single-page-application"`. Having this file also stops
  `wrangler deploy` from trying to auto-configure Vite, which needs Vite 6+ (this project stays on Vite 5).
- **Build:** `npm run build` → `dist/` · Node 22 (from `.nvmrc`). Cloudflare then runs `npx wrangler deploy`.
- **Deploys:** every push to `main` is built and deployed automatically.
- **Domain:** `quickerlogistics.ca` is registered at Squarespace; its DNS is managed in Cloudflare.
- **Headers:** `public/_headers` (copied into `dist/`) sets caching and basic security headers.
- **www → non-www:** done with a Cloudflare Redirect Rule (domain-level redirects can't go in a `_redirects` file):
  `quickerlogistics.ca` → Rules → Redirect Rules → "Redirect from WWW to root" (301), with the `www` DNS record proxied.

Live site: https://quickerlogistics.ca/
