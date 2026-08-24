# OatMagic

B2B-first oat milk brand for the Indian HoReCa market (cafés, restaurants, hotels, cloud kitchens, bakeries, distributors, private-label buyers).

The site is a **lead-generation** tool — its job is to make the B2B sales conversation faster, easier, and more confident. Quote-led, WhatsApp-led, not buy-now.

## Layout

```
OATMAGIC/
├── frontend/             # Next.js 15 (App Router) + TypeScript + Tailwind v4
│   ├── app/              # Routes (13 pages + dynamic [sku] + dynamic [form])
│   ├── components/       # Sections, UI primitives, layout shell
│   ├── lib/              # Server Actions, Zod schemas, DB pool, whatsapp helper
│   ├── public/           # Static assets (WebP product images, OG image, video)
│   └── *.config.mjs      # Next / Tailwind / TS configs
└── backend/              # Postgres schema (leads table)
```

## Stack at a glance

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript strict |
| Styling | Tailwind v4 + OKLCH tokens |
| Database | Postgres (Neon in production) via `pg` |
| Email | Resend (transactional) |
| Analytics | Plausible |
| Bot protection | Cloudflare Turnstile |
| Hosting | Vercel |

## Local development

```bash
cd frontend
npm install
npm run dev          # http://localhost:3000
```

Required env vars in `frontend/.env` (see `frontend/.env.example`):
- `DATABASE_URL` — Postgres connection string

Optional (for production):
- `RESEND_API_KEY`, `PLAUSIBLE_DOMAIN`, `TURNSTILE_*`

## Production build

```bash
cd frontend
npm run build
npm start
```

Build target: <2.0 s LCP, <200 ms INP, <0.1 CLS, <200 kB First Load JS per route.

## Architecture notes

- **Header + Footer** live in `app/layout.tsx` so they appear on every page automatically
- **StickyCta** (mobile bottom bar with WhatsApp + Request a quote) also lives in root layout, mobile-only via `lg:hidden`
- **Server Actions** in `lib/actions/lead.ts` are the only mutation entry point
- **BottleMotion** section on the homepage autoplays + loops the bottle pour video, with mouse parallax + Ken Burns on mobile
- **JSON-LD** Organization schema on homepage, Product schema on each product page
- **OG image + Twitter card** generated dynamically via `app/opengraph-image.tsx` + `app/twitter-image.tsx`
- **robots.txt + sitemap.xml** at `app/robots.ts` + `app/sitemap.ts` (auto-generated from route list)

## Lead flow

1. Buyer lands on `/` (or any page)
2. Hero CTAs → `/quote` (multi-step) or `/sample` (multi-step) or `/contact` (single-step)
3. Server Action validates with Zod, inserts into `leads` table with `consent: true` recorded
4. Slack / email notification fires (configured separately)
5. Buyer lands on `/thank-you/[form]`

## Conventions

- All copy lives in components, not in CMS. Update components → commit → push.
- All images stored as WebP. Convert JPEGs with `node convert-to-webp.js` (gitignored utility).
- All animations respect `prefers-reduced-motion: reduce`.
- All B2B WhatsApp links use `lib/whatsapp.ts` helper, never hardcode the number.
