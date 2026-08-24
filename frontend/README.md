# OatMagic — Frontend

Next.js 15 (App Router) + TypeScript + Tailwind v4. The single source for the live site.

## Quickstart

```bash
npm install
npm run dev          # http://localhost:3000
```

Requires `frontend/.env` with `DATABASE_URL`. See `.env.example` for the full template.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start dev server on :3000 |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | Next.js lint |
| `npm run typecheck` | `tsc --noEmit` (no emit, just type-check) |

## Routes

| Path | File | Notes |
|---|---|---|
| `/` | `app/page.tsx` | Homepage — Hero → ProductRange → BangerLine → BottleMotion → Industries → B2bQuote → FooterCta |
| `/products` | `app/products/page.tsx` | Product range index (4 SKUs) |
| `/products/[sku]` | `app/products/[sku]/page.tsx` | Per-product detail (dynamic) |
| `/quote` | `app/quote/page.tsx` | 5-step B2B quote form |
| `/sample` | `app/sample/page.tsx` | 4-step sample request form |
| `/contact` | `app/contact/page.tsx` | Single-step general enquiry form |
| `/about` | `app/about/page.tsx` | About the team |
| `/sustainability` | `app/sustainability/page.tsx` | Sustainability claims |
| `/thank-you/[form]` | `app/thank-you/[form]/page.tsx` | Post-submit (dynamic form type) |
| `/terms`, `/privacy`, `/cookies` | `app/{terms,privacy,cookies}/page.tsx` | Legal |
| `/sitemap.xml` | `app/sitemap.ts` | Auto-generated |
| `/robots.txt` | `app/robots.ts` | Auto-generated |
| `/icon`, `/opengraph-image`, `/twitter-image` | `app/{icon,opengraph-image,twitter-image}.tsx` | Dynamic OG / favicon |
| 404 | `app/not-found.tsx` | Custom 404 with WhatsApp / quote CTAs |

## Structure

```
app/
├── layout.tsx              # Root layout: Header + Footer + StickyCta
├── page.tsx                # Homepage composition (see Routes above)
├── globals.css             # All design tokens + animations
├── sitemap.ts              # SEO sitemap (auto-generated from route list)
├── robots.ts               # robots.txt (auto-generated)
├── icon.tsx                # 32x32 favicon
├── opengraph-image.tsx     # 1200x630 OG image (dynamic)
├── twitter-image.tsx       # Twitter card image
├── not-found.tsx           # 404
└── [route]/                # One folder per page

components/
├── layout/                 # Header, Footer, StickyCta, SmoothScroll
├── sections/               # Hero, ProductRange, BangerLine, BottleMotion, Industries, B2bQuote, FooterCta, HeroBackground
└── ui/                     # Button, SectionReveal, BouncingText, ProductVideo, etc.

lib/
├── actions/lead.ts         # Server Actions (quote, sample, contact, homepage)
├── schemas/lead.ts         # Zod validation schemas
├── db.ts                    # Postgres pool
├── whatsapp.ts              # Phone number + wa.me link helper
└── utils.ts                 # cn() and other small utilities

public/
├── images/products/         # 8 product photos (WebP, ~85 KB each)
├── images/personas/         # 3 industry persona photos (WebP)
├── videos/                  # 4 product videos (~2.4 MB each)
└── icons/                   # SVG icon set
```

## Conventions

- **Server vs Client Components** — Default to Server. Add `"use client"` only when you need `useState`, `useEffect`, event handlers, or browser APIs.
- **Images** — Use `next/image` (`<Image>`), not raw `<img>`. Always provide `alt` and `sizes`.
- **Videos** — Use `<video autoPlay loop muted playsInline preload="metadata">`. The `ProductVideo` component already wraps this.
- **Form actions** — Always go through Server Actions in `lib/actions/lead.ts`. Never accept form data directly in components.
- **Consent** — Every form must include a required consent checkbox (DPDP Act, 2023). Schema enforces this; UI enforces it; DB records it.
- **WhatsApp links** — Always go through `whatsappUrl()` from `lib/whatsapp.ts`. Never hardcode the number in components.

## Design tokens

All in `app/globals.css`:

- **Color**: OKLCH — `--color-oat-tan` (cream surface), `--color-ink-900` (primary text), `--color-ink-700/500/300`, `--color-amber-warm` (CTA), `--color-green-quiet` (status), `--color-success`, `--color-error`
- **Spacing**: Tailwind default scale (4 px base)
- **Radius**: `--radius-xs/sm/md/lg`
- **Easing**: `--ease-out-quart`

## Animations

- `.reveal`, `.reveal-1` through `.reveal-7` — entrance staggering (used in Hero)
- `kb-1` through `kb-4` — 4 distinct Ken Burns patterns (one per product card) — never sync
- `.floating-brand` + SVG `#liquid-distort` filter — scroll-velocity-driven wordmark distortion (Hero)
- All animations respect `prefers-reduced-motion: reduce`.

## Performance targets

- LCP < 2.0 s on Indian mobile 4G
- INP < 200 ms
- CLS < 0.1
- JS per route < 200 kB (First Load)

## Deploy

Pushed to `origin/master` → Vercel auto-deploys. No CI config needed; Vercel detects Next.js and runs `next build` automatically.
