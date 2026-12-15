# StockPoint website

Single-page B2B landing for **Stockpoint Pte. Ltd.** — free-trial cashless combo vending for Singapore host sites.

## Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
- Contact form → `/api/contact` → [Web3Forms](https://web3forms.com) → `stockpointsg@gmail.com`

## Page

One landing at `/` with:

Hero · How it works · Benefits · Who we serve · Sample menu · Machine · FAQ · Contact · Footer

Legacy routes (`/partners`, `/customers`, `/suppliers`, `/contact`) permanently redirect into page anchors.

## Brand

- Mascot: `public/brand/stockpoint-mascot.jpg`
- Palette CSS vars: `--teal`, `--royal`, `--orange` (from mascot art)

## Downloads

| File | Public path |
| --- | --- |
| One-page overview | `/docs/Stockpoint_One_Page_Overview.pdf` |
| Sample menu | `/docs/Stockpoint_Menu_Preview.pdf` |

## Still placeholder

- Machine photography (mascot used as brand stand-in)

## Local development

```bash
npm install
cp .env.example .env.local
# set WEB3FORMS_ACCESS_KEY (optional for UI; required for live delivery)
npm run dev
```

## Required secrets

| Name | Purpose |
| --- | --- |
| `WEB3FORMS_ACCESS_KEY` | Delivers contact form to `stockpointsg@gmail.com` via Web3Forms |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO / sitemap / OG |

Create the Web3Forms key with access email **stockpointsg@gmail.com**. Never commit the value.

## Scripts

- `npm run dev` / `npm run build` / `npm run start` / `npm run lint`
