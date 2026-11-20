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
│   ├── Contact.tsx         ← contact form (also used for "Send a Resume")
│   └── InnerPages.tsx      ← Services, About, Drive With Us, FAQ, legal, 404
└── styles/global.css
public/images/              ← photos and flags (sources in public/images/CREDITS.md)
public/_headers             ← Cloudflare Pages caching + security headers
public/_redirects           ← Cloudflare Pages path redirects (www → non-www is a dashboard rule, see below)
```

## Routes

Routes use hash URLs (e.g. `/#/contact`), so every page is served by `index.html` and refreshes work on any static host.

`/`, `/services`, `/freight-hauling`, `/machinery-transportation`, `/lumber-hauling`,
`/wide-oversize-shipments`, `/specialized-shipments`, `/about`, `/drive-with-us`, `/faq`,
`/contact`, `/send-a-resume`, `/privacy-policy`.

## Editing content

Change text, services, phone number and images in `src/data/site.ts`.
To use your own photos, replace the files in `public/images/` keeping the same names.

## Contact form

The Contact and Send a Resume forms post to [Web3Forms](https://web3forms.com), which emails each submission.
Put your Web3Forms access key in `WEB3FORMS_ACCESS_KEY` at the top of `src/pages/Contact.tsx`
(the key is meant to be public; it only allows sending to your inbox).

## Deployment

- **Hosting:** Cloudflare Pages, connected directly to this GitHub repo. No GitHub Action is used.
- **Build settings:** build command `npm run build` · output directory `dist` · Node 22 (from `.nvmrc`).
- **Deploys:** every push to `main` is built and deployed automatically by Cloudflare.
- **Domain:** `quickerlogistics.ca` is registered at Squarespace; its DNS is managed in Cloudflare.
- **Headers:** `public/_headers` (copied into `dist/`) sets caching and basic security headers.
- **www → non-www:** Cloudflare Pages' `_redirects` can't redirect a whole domain, so this is a dashboard rule:
  `quickerlogistics.ca` → Rules → Redirect Rules → "Redirect from WWW to root" (301), with the `www` DNS record proxied.

Live site: https://quickerlogistics.ca/
