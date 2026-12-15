# StockPoint website

Marketing and lead-gen site for **Stockpoint Pte. Ltd.** (Singapore snack + chilled-drinks vending).

## Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
- Contact form → `/api/contact` → [Web3Forms](https://web3forms.com) → `stockpointsg@gmail.com`

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Brand-first home + routes into Partners / Customers / Suppliers |
| `/partners` | Concepts, machine suppliers, location partners, gym/protein angle |
| `/customers` | Host sites (offices, industrial, malls, schools, etc.) |
| `/suppliers` | Drinks, snacks, distributable products |
| `/contact` | Lead form + direct contact details |

## Local development

```bash
npm install
cp .env.example .env.local
# set WEB3FORMS_ACCESS_KEY (optional for UI; required for live delivery)
npm run dev
```

## Required secrets

| Name | Where | Purpose |
| --- | --- | --- |
| `WEB3FORMS_ACCESS_KEY` | Server env (Vercel / host / Cursor app secrets) | Delivers contact form posts to Gmail via Web3Forms |
| `NEXT_PUBLIC_SITE_URL` | Build/runtime env | Canonical URL for SEO (`sitemap.xml`, `robots.txt`, Open Graph) |

### Wiring contact → Gmail

1. Create a free key at [web3forms.com](https://web3forms.com) using **stockpointsg@gmail.com**.
2. Set `WEB3FORMS_ACCESS_KEY` in the deployment environment (never commit the value).
3. Submit a test from `/contact` and confirm the message arrives in that inbox.

Without the key, the form still validates and returns a clear “not configured” message with email/WhatsApp fallbacks.

## Scripts

- `npm run dev` — local server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint

## Brand notes

- Public face: Branson Lee · `stockpointsg@gmail.com` · WhatsApp +65 9796 1116
- Do not invent live partnerships; overseas gym/protein examples are cited as public analogues only
- No warm food in current offer
