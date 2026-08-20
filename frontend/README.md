# OatMagic Website — Round 1 First Draft

> B2B-first website for **OatMagic**, a bulk / foodservice oat-milk brand.
> Stack: Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui primitives.
> Status: Round 1, first draft (homepage hero + 5 supporting sections).

---

## Run locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

Other scripts:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # next lint
npm run build       # production build
```

## What this draft contains

| Section | Status |
|---|---|
| Header (sticky, mega-menu-ready) | ✅ |
| Hero (editorial typography per `research/04`) | ✅ |
| Brand Band (3 statements) | ✅ |
| Why OatMagic (4 differentiators) | ✅ |
| Product Range (6 placeholder SKU cards) | ✅ |
| B2B Inline Quote Card (4 fields, optimistic) | ✅ |
| Footer (5-column + cert strip) | ✅ |
| Sticky mobile CTA | ✅ |
| 16 routes (skeleton) | ⏳ Round 2 |

## Design tokens

All visual tokens come from `../research/05_design_system_direction.md`:

- **OKLCH color palette** (primary `#0F1A14`, surface `#F6F2EA`, accent `#FF5B1F`)
- **4px spacing base**, 4/8/16px radius scale
- **Inter** body + display via `next/font/google` (free; GT Sectra to be added once Suhas confirms)
- **shadcn/ui** Button (new-york variant) themed to our tokens

## Folder map

```
frontend/
├── app/
│   ├── globals.css          ← Tailwind v4 + @theme + OKLCH tokens
│   ├── layout.tsx           ← root layout, Inter font
│   └── page.tsx             ← homepage
├── components/
│   ├── ui/
│   │   └── button.tsx       ← shadcn Button, themed
│   ├── sections/            ← hero, brand-band, why, range, b2b-quote, footer-cta
│   └── layout/              ← header, footer, sticky-cta
├── lib/
│   ├── utils.ts             ← cn() helper
│   └── whatsapp.ts          ← deep-link builder
├── components.json          ← shadcn config
├── package.json
├── tsconfig.json
├── next.config.mjs
└── postcss.config.mjs
```

## What's intentionally a placeholder

Per the HANDOFF.md §6 placeholder protocol — every `<TBD by Suhas>` is honest, not aspirational:

- Logo → wordmark "oatmagic"
- Photography → flat color blocks + type
- Phone → `+91 96632 51106`
- Email → `sales@oatmagic.example`
- Domain → `oatmagic.example`

## Deployment to Vercel

Since the project directory is divided into `frontend/` and `backend/` directories, deploy it on Vercel by doing the following:

1. **Import Repository:** Log in to [Vercel](https://vercel.com) and click **Add New** > **Project** and import your Git repository.
2. **Configure Settings:**
   - Under **Root Directory**, click **Edit** and select the `frontend` folder (or type `frontend`).
   - Framework Preset should be automatically set to **Next.js**.
   - Build Command should be `npm run build` (default).
   - Output Directory should be `.next` (default).
3. **Deploy:** Click the **Deploy** button. Vercel will build the Next.js app in the `frontend` folder and serve it globally.

## Next steps

See `RUN_REPORT.md` after Round 1 sign-off; Round 2 will:

1. Wire the 15 remaining routes (skeleton today)
2. Hook up the quote form to a Server Action + Resend + Postgres
3. Add the 38 components listed in research/05 §9
4. Real photography + brand assets once Suhas delivers them
