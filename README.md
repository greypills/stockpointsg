# StockPoint website

Single-page B2B landing for **Stockpoint Pte. Ltd.** — free-trial cashless combo vending for Singapore host sites.

## Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
- Also runnable on Cloudflare Workers via [vinext](https://github.com/cloudflare/vinext) (`vite` + `@vinext/cloudflare`)
- Contact form → `/api/contact` → [Web3Forms](https://web3forms.com) → `stockpointsg@gmail.com`

## Page

Landing at `/` with:

Hero · How it works · Benefits · Who we serve · **Site-fit quiz / site-walk booking** · Sample menu · PDF assets · FAQ · Contact · Footer

**Segment landings** at `/for/[slug]` (sports, hotels-coliving, schools, dorms, offices, industrial).

### Lead tools

| # | Feature | Where |
| --- | --- | --- |
| 1 | Site-fit quiz | `/#site-fit` |
| 2 | Site-walk booking | `/#book-walk` |
| 3 | Segment landings | `/for/...` |
| 5 | Lead nurture | Day 0 PDF handoff in UI + Day 0–14 playbook in owner email |
| 6 | CRM sync | Structured Web3Forms fields + optional `CRM_WEBHOOK_URL` |

Legacy routes (`/partners`, `/customers`, `/suppliers`, `/contact`) permanently redirect into page anchors.

## Brand

- Mascot: `public/brand/stockpoint-mascot.jpg`
- Palette CSS vars: `--teal`, `--royal`, `--orange` (from mascot art)

## Downloads

| File | Public path |
| --- | --- |
| One-page overview | `/docs/Stockpoint_One_Page_Overview.pdf` |
| Sample menu | `/docs/Stockpoint_Menu_Preview.pdf` |

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Put secrets only in **`.env.local`** (gitignored). Restart `npm run dev` after editing env.

## Required secrets

| Name | Where | Purpose |
| --- | --- | --- |
| `WEB3FORMS_ACCESS_KEY` | Server env only (`.env.local` locally; host/CI secrets in deploy). Read by `/api/contact` via `process.env` — never `NEXT_PUBLIC_*`. | Delivers contact / quiz / booking leads to `stockpointsg@gmail.com` |
| `CRM_WEBHOOK_URL` | Optional server env | POST JSON lead rows to Zapier / Make / Apps Script |
| `NEXT_PUBLIC_SITE_URL` | Build/runtime env | Canonical URL for SEO / sitemap / OG |

### Setting `WEB3FORMS_ACCESS_KEY`

1. Create a key at [web3forms.com](https://web3forms.com) with access email **stockpointsg@gmail.com**.
2. Local: add to `.env.local` as `WEB3FORMS_ACCESS_KEY=…` (see `.env.example`).
3. Production (Workers): set a Worker secret named `WEB3FORMS_ACCESS_KEY` (dashboard or `npx cf workers secrets update`).
4. **Never** commit the value, paste it into source, or prefix it with `NEXT_PUBLIC_`.

`.gitignore` ignores `.env*` and allows only `.env.example` (empty placeholder). Without the key, `/api/contact` returns `503` + `UNCONFIGURED` and the UI falls back to WhatsApp/email.

## Cloudflare Workers (vinext)

```bash
npm install
npx cf auth login
npm run deploy:vinext
```

Config: `vite.config.ts`, `cloudflare.config.ts` (Worker name `stockpoint-website`).  
Dev/preview: `npm run dev:vinext` / `npm run build:vinext` / `npm run start:vinext`.  
Classic Next.js scripts (`dev` / `build` / `start`) still work.

## Scripts

- `npm run dev` / `npm run build` / `npm run start` / `npm run lint`
- `npm run dev:vinext` / `npm run build:vinext` / `npm run start:vinext` / `npm run deploy:vinext`
