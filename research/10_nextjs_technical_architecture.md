# OatMagic — Next.js Technical Architecture (Phase 1: Research)

> **Audience:** A senior engineer who will implement this site without re-asking "why this?".
> **Scope:** Architecture, stack choices, and rationale. No code in this file.
> **Date:** 2026-08-20

OatMagic is a content-driven B2B oat-milk brand. Traffic is dominated by bulk buyers (distributors, HORECA, private-label brands) doing research, comparing spec sheets, then either submitting a quote/sample form or clicking a WhatsApp CTA. The site's job is to convert qualified intent into qualified leads, not entertain visitors. That single job drives every architectural choice below: every dependency earns its bundle weight by serving conversion, lead capture, or trust.

---

## 1. Stack decision matrix

Each decision below names the rejected alternative and the tradeoff accepted.

### 1.1 Next.js — App Router (not Pages Router)
- **Recommendation:** Next.js 15.x with App Router (`app/` directory), React 19 canary as bundled by Next.js.
- **Why App Router over Pages Router:** Server Components let the marketing surface (home, product, about, blog, spec sheets) render on the server with zero JS shipped to the client. For a content-heavy B2B site, that translates directly to better INP, lower TTFB on cold load, and a much smaller client bundle. The Pages Router ships all of `next/router`, `next/link`, and the route subtree as client JS by default — measurable cost for a site that doesn't need client routing.
- **Why not Pages Router:** Pages Router is now in maintenance; new features (form `useActionState`, `next/form`, partial prerendering, the new metadata API with `metadataBase`/OG streaming) are App-Router-only. Adopting it in 2026 means picking the dying surface.
- **Tradeoff accepted:** Mental overhead of Server vs Client component boundaries, async dynamic APIs (`cookies()`, `headers()`, `searchParams` are now async), and the immature third-party-ecosystem edge cases (a handful of legacy client libs assume Pages Router hooks).

### 1.2 TypeScript — mandatory, strict
- **Recommendation:** TypeScript 5.6+, `"strict": true`, `noUncheckedIndexedAccess: true`, `exactOptionalPropertyTypes: true`.
- **Why:** A lead-capture form that ships with `any` on its payload is how PII leaks and validation gaps happen. Zod-inferred types flow into RSC props and form components, and `strict` catches every nullability hole before it ships. The team writes Zod schemas once; everything downstream (props, Server Action inputs, API responses) is typed from the same source.
- **Tradeoff accepted:** Slightly slower write velocity in week one; paid back many times over by week six when refactoring.

### 1.3 Styling — Tailwind v4 (not CSS Modules + tokens)
- **Recommendation:** Tailwind CSS v4 (oxide engine, CSS-first config) + a small token layer in CSS variables for brand color, spacing scale, and typography scale.
- **Why Tailwind v4 over CSS Modules:** For a single-team, content-driven site, Tailwind co-locates design decisions with markup, removing the "is the class name right?" loop. v4's oxide engine is measurably faster on cold builds and the CSS-first `@theme` config means brand tokens live in one CSS file rather than a JS+CSS+PostCSS chain.
- **Why not CSS Modules + tokens:** They scale better in design-system-heavy apps (Figma-to-token pipelines, multi-brand), but OatMagic has one brand and a small surface. The discipline of maintaining BEM-style module names per component would cost more than it saves.
- **Why not CSS-in-JS (styled-components, emotion):** Runtime CSS-in-JS adds JS parse/eval cost on every mount and is actively discouraged on RSC — it cannot run in Server Components. Tailwind compiles to static CSS.
- **Tradeoff accepted:** Class-name readability suffers vs a clean BEM naming convention. Mitigated by lint rules (`tailwindcss/classnames-order`) and a `cn()` helper for conditional classes.

### 1.4 Component layer — Server Components by default, Client Components where required
- **Recommendation:** Server Components for everything except interactive islands (mobile nav, forms with realtime validation, animation triggers, video players, comparison tool).
- **Why:** The marketing surface has no state. Hero, product cards, spec table, FAQ, footer — all static. Sending them as RSC means zero hydration cost. The Client Components are kept narrow (`"use client"` at the smallest sub-tree that needs it) and lifted up only when state, browser APIs, or event handlers are required.
- **Tradeoff accepted:** A learning curve around "what does this component need?" and the occasional mistake of pushing state down too far.

### 1.5 Forms — React Hook Form + Zod (client) + Server Actions (server)
- **Recommendation:** `react-hook-form` v7 for client-side UX (instant validation, pending states, accessibility wiring), `zod` for schema, Server Action as the single submission sink. Server re-validates with the same Zod schema before persisting or emailing.
- **Why not native `<form action={serverAction}>` only:** Progressive enhancement is great for a contact form, but OatMagic has a **multi-step quote form** with conditional fields, dependent dropdowns (industry → use case → monthly volume), and cross-field validation (e.g., min volume vs country). That needs state. `react-hook-form` + Zod's `resolver` is the cleanest path.
- **Why not a client-only form lib posting to `/api/...`:** Loses the Server Action CSRF/Origin-check guarantees and double-renders work.
- **Tradeoff accepted:** Adding RHF (~9 KB gzipped) is justified; we will not add form-state libraries (`formik`, `react-final-form`).

### 1.6 Data fetching — RSC + native `fetch` + `revalidate`
- **Recommendation:** Fetch in Server Components with `{ next: { tags: ['products'], revalidate: 3600 } }`. Mutations call Server Actions which call `revalidateTag('products')` to invalidate. No `swr`, no `react-query`.
- **Why:** The site reads from at most one headless CMS or a static JSON tree. Server-side `fetch` with tag-based revalidation is enough. Pulling in a client cache library is pure overhead — there is no client cache to manage.
- **Tradeoff accepted:** No optimistic UI on list pages (none needed; mutations only happen via forms).

### 1.7 Image strategy — `next/image` + remote loader + blur placeholder
- **Recommendation:** All product/spec imagery goes through `next/image`. CMS-hosted images use the `loaderFile: 'remoteLoader.ts'` pattern with AVIF/WebP, sizes declared per breakpoint, `placeholder="blur"` (blurDataURL stored alongside the image in the CMS or generated at build).
- **Why:** `next/image` is the single largest LCP win available. It generates responsive `srcset`, picks AVIF when supported, lazy-loads off-screen images, and prevents CLS by reserving dimensions.
- **Tradeoff accepted:** Slightly more friction uploading imagery to the CMS (blur hash needed); offset by a script in the content pipeline that generates it on upload.

### 1.8 Font strategy — `next/font/google` with subsetting
- **Recommendation:** Self-hosted fonts via `next/font`, `display: 'swap'`, subset to Latin-Ext (Indian English + basic diacritics for distributor names), preloaded for hero text only.
- **Why:** `next/font` removes the FOIT/FOUT race by inlining the @font-face and hash-collisioning it; the file is self-hosted so no third-party DNS hop. Subsetting to Latin-Ext cuts ~60% of the weight of a generic Latin font.
- **Tradeoff accepted:** Self-hosted fonts require a Vercel-side deploy when the font family changes; trivial.

### 1.9 Animation library — Motion (formerly Framer Motion) for orchestration, CSS for primitives
- **Recommendation:** `motion` (the renamed Framer Motion) for page-transition orchestration, scroll-linked storytelling, and form micro-interactions. CSS transitions for hover/focus state and small layout shifts.
- **Why Motion over GSAP:** Motion is React-native; it integrates with RSC client islands and supports `prefers-reduced-motion` via a one-line config. GSAP is more powerful for timeline animations but is vanilla JS and would mean maintaining a separate animation system.
- **Why not pure CSS:** CSS handles hover/focus well but cannot do scroll-linked storytelling, layout animations, or coordinated entry/exit orchestration without ad-hoc IntersectionObserver plumbing.
- **Why not Lottie / Rive:** No animated illustration pipeline planned for v1.
- **Tradeoff accepted:** Motion adds ~30 KB gzipped. Hard-capped per route at 60 KB JS budget; anything more requires a code-split island.

### 1.10 Icons — `lucide-react`
- **Recommendation:** `lucide-react` tree-shaken icon set.
- **Why Lucide over Phosphor:** Lucide's tree-shaking is more aggressive (per-icon import path), the icon count covers 95% of B2B UI needs, and the strokes are 1.5 px (clean, modern). Phosphor has more visual variety but ships heavier if you need its `fill` variants.
- **Tradeoff accepted:** Icons are visually narrower than Phosphor's "duotone" variants. Acceptable for a B2B aesthetic.

### 1.11 Transactional email — Resend
- **Recommendation:** Resend as the primary transactional email provider, with a webhook to Slack for the sales team's instant notifications.
- **Why Resend over Postmark:** Resend ships a React Email component library natively, which means the same TypeScript components render both the email and a Storybook preview; that is a real win for a small team. Pricing and deliverability for transactional volume at OatMagic's scale are equivalent.
- **Why not AWS SES:** SES is 5× cheaper per email but requires SPF/DKIM/DMARC plumbing, bounce/complaint webhook handling, and dedicated-IP reputation management. At OatMagic's volume (<5k emails/month at v1), the engineering cost of SES exceeds the savings.
- **Tradeoff accepted:** Resend is a young vendor vs Postmark; mitigated by their React Email DX and standard SMTP fallback path.

### 1.12 CMS strategy at v1 — MDX + Git (not headless)
- **Recommendation:** MDX files in `/content/` checked into the repo. Each MDX file has frontmatter validated by Zod at build time. The "CMS" is GitHub + a `/admin` route guarded behind auth for non-technical staff to commit via PR.
- **Why MDX over Sanity / Contentful / Payload:** At v1 the content set is small (~15 marketing pages, ~10 blog posts, ~6 product pages, ~6 spec sheets). The schema is mostly text + image + a small "table" for spec data. A headless CMS adds a vendor, a webhook, a preview environment, a per-seat license, and a separate auth model — none of which we need yet.
- **Why MDX over plain Markdown:** Spec sheets occasionally need a `<ComparisonTable />` component embedded. MDX gives us that without breaking out a CMS.
- **Why MDX over static JSON:** JSON cannot render rich text (ingredients list, regulatory paragraphs) without a separate templating step.
- **Why not Tina / Decap / Sanity Studio:** All three are excellent, but each is "headless CMS + Git backend." The cost is mostly the editor experience, which for ~5 contributors can be a Notion-driven PR workflow.
- **Tradeoff accepted:** Non-technical content editors must learn a PR flow. We will document it and provide a Notion → MDX export script.

### 1.13 Hosting — Vercel
- **Recommendation:** Vercel for hosting, image optimization, edge functions, preview deploys.
- **Why Vercel over self-hosted Node + Cloudflare:** OatMagic is a single-team marketing site with no compliance constraint pinning it to a region. Vercel's preview-deploy-per-PR, native Next.js support (zero-config ISR, `next/image` optimizer, edge middleware), and edge network are unmatched for this workload. The cost at our traffic scale is a rounding error.
- **Why not Cloudflare Pages:** Pages lacks the same depth of Next.js App Router integration (streaming, RSC edge runtime parity is still maturing). Excellent for static sites, second-best for App Router sites in 2026.
- **Tradeoff accepted:** Vendor lock-in to Vercel-specific features (Vercel Analytics, Edge Config). Mitigated by using only portable Next.js APIs for the core, with Vercel-specific features behind a `lib/vercel/*` shim.

### 1.14 Logging / observability — Vercel Logs + structured JSON to Axiom
- **Recommendation:** Vercel native logs + structured JSON request logs shipped to Axiom (or a self-hosted Loki). No Datadog, no New Relic at v1.
- **Why:** At v1 traffic the goal is "see what's broken and how often," not "trace every microservice." Vercel Logs cover request-level visibility; Axiom gives a queryable 30-day window over structured JSON.
- **Tradeoff accepted:** No APM-grade tracing. Revisit if the site grows to a logged-in portal.

### 1.15 Error tracking — Sentry
- **Recommendation:** Sentry for client and server errors, with source maps uploaded on build.
- **Why Sentry over Rollbar / Highlight.io:** Sentry's Next.js SDK is mature, supports Server Actions, edge runtime, and React 19 error boundaries. The free tier covers v1 volume.
- **Why not Highlight.io:** Session replay would be valuable, but for a content site the conversion funnel in analytics gives equivalent insight with less PII risk.
- **Tradeoff accepted:** Sentry's session replay feature is not enabled at v1 (PII/privacy concerns with form fields). Form errors are tracked via the analytics layer instead.

---

## 2. App Router architecture

### 2.1 Folder layout

```
/
├── app/
│   ├── (marketing)/             # route group — public marketing
│   │   ├── layout.tsx           # header + footer
│   │   ├── page.tsx             # home
│   │   ├── about/page.tsx
│   │   ├── products/
│   │   │   ├── page.tsx
│   │   │   ├── [slug]/page.tsx
│   │   │   └── compare/page.tsx
│   │   ├── spec-sheets/page.tsx
│   │   ├── industries/[slug]/page.tsx
│   │   └── blog/[slug]/page.tsx
│   ├── (forms)/                 # route group — form-focused
│   │   ├── layout.tsx           # minimal chrome, focus on form
│   │   ├── quote/page.tsx
│   │   ├── sample/page.tsx
│   │   ├── distributor/page.tsx
│   │   └── contact/page.tsx
│   ├── (legal)/                 # route group — legal pages
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   └── cookies/page.tsx
│   ├── api/                     # route handlers — webhooks only
│   │   ├── revalidate/route.ts  # CMS webhook → revalidateTag
│   │   └── healthz/route.ts
│   ├── layout.tsx               # root layout
│   ├── not-found.tsx
│   ├── error.tsx                # root error boundary
│   ├── global-error.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── opengraph-image.tsx
│   └── icon.tsx
├── components/
│   ├── ui/                      # primitives (Button, Input, Dialog)
│   ├── sections/                # composed (Hero, ProductGrid, FAQ)
│   └── forms/                   # form-specific (QuoteForm, SampleForm)
├── lib/
│   ├── actions/                 # Server Actions ("use server")
│   ├── cms/                     # MDX loaders + frontmatter parsing
│   ├── email/                   # Resend templates
│   ├── analytics/               # event helpers
│   ├── validation/              # Zod schemas
│   └── utils/
├── hooks/                       # client hooks
├── types/                       # shared TS types
├── data/                        # static JSON (industries, FAQ)
├── content/                     # MDX files
├── public/                      # static assets
└── styles/
    ├── globals.css              # Tailwind base + tokens
    └── tokens.css               # brand CSS variables
```

**Reasoning per layer:**
- `app/` holds only routing. No business logic. Each route group has its own layout so (forms) can render without the marketing header if the form is embedded in an ad landing page.
- `components/ui/` is the design system — primitives with no domain logic, fully typed props.
- `components/sections/` is composed — Hero, ProductGrid, SpecSheet. Each maps 1:1 to a marketing surface section. They are Server Components unless they need state.
- `components/forms/` holds form components that bridge `react-hook-form` + Server Actions. These are necessarily client components.
- `lib/` is pure functions and side-effecting adapters. No JSX in `lib/`.
- `content/` is the CMS substitute. MDX is parsed at build with `next-mdx-remote` or `velite`.

### 2.2 Route groups strategy

`(marketing)`, `(forms)`, `(legal)` are URL-invisible groups that share a layout. This lets us:
- Mount a minimal layout on `/quote` and `/sample` so the page loads fast on slow mobile networks (WhatsApp-click landing pages).
- Exclude legal pages from marketing analytics by checking the route group in the analytics helper.
- Give marketing pages a `BreadcrumbList` schema without leaking it into the legal group.

### 2.3 Server / Client component split — 7-rule heuristic

A component becomes a Client Component (`"use client"` at the top) **only if at least one** of the following is true:
1. It uses `useState`, `useReducer`, `useEffect`, or any other React hook.
2. It uses a browser-only API (`window`, `IntersectionObserver`, `matchMedia`).
3. It binds an event handler other than `onSubmit` to a `<form>`.
4. It uses a third-party React lib that itself requires a client root.
5. It animates via Motion or another imperative animation lib.
6. It owns a `ref` that must update on render.
7. It is the leaf of a `react-hook-form` `<FormProvider>` subtree.

Otherwise, it is a Server Component. The rule is applied at the *smallest* enclosing subtree that requires client behavior — not at the page level.

### 2.4 Server Actions — when to use, when not to

**Use Server Actions for:**
- Form submissions (quote, sample, distributor, contact)
- "Subscribe to blog" buttons
- "Add to comparison" interactions that must persist server-side state (rare; usually client-only)
- Any mutation triggered by a `<form>` or a fetch wrapper

**Do NOT use Server Actions for:**
- Anything that must return a stream (use a Route Handler with `Response` stream).
- Webhook receivers (use `route.ts` with raw body parsing).
- High-frequency public endpoints (rate limiting + caching needs are clearer with Route Handlers).

### 2.5 Middleware

`middleware.ts` at the project root handles:
- Geo-aware redirect (e.g., Indian visitors to `/in`, EU visitors to a cookie banner splash) — pure header-based logic.
- A `Vary: Cookie` rewrite when analytics consent flips.
- Adding baseline security headers (`X-Content-Type-Options`, `Referrer-Policy`) to responses that bypass edge caching.
- A simple bot-trap (no User-Agent = 404).

Middleware does **not** do authentication — at v1 the `/admin` route is gated by a single shared-secret basic-auth check in middleware itself.

### 2.6 Metadata API

- Static `export const metadata: Metadata = { ... }` per route for known-stable pages (home, about).
- `generateMetadata({ params })` for dynamic routes (products, blog posts, spec sheets) — pulls from MDX frontmatter.
- `metadataBase` set at the root layout so OG/Twitter images resolve absolute URLs.
- OG image generation via `opengraph-image.tsx` (Next.js dynamic OG renderer, no external service needed).

### 2.7 File-system routing conventions

Standard files used:
- `page.tsx` — the route UI
- `layout.tsx` — shared chrome
- `loading.tsx` — Suspense boundary with skeleton
- `error.tsx` — error boundary (must be a Client Component — Next.js rule)
- `not-found.tsx` — 404 UI (server component allowed)
- `global-error.tsx` — root error fallback when root layout itself crashes
- `route.ts` — API endpoint (only in `/app/api/`)
- `opengraph-image.tsx` / `icon.tsx` — generated assets

---

## 3. Project structure

Tree above (§2.1). Separation of concerns:

- **`app/`** is routing only. Each `page.tsx` imports sections from `components/sections/` and passes MDX-loaded data.
- **`components/ui/`** is the design system. It depends on nothing in `app/` or `lib/` other than `lib/utils/cn.ts`. It is pure presentation.
- **`components/sections/`** composes `ui/` primitives and may import from `lib/cms` to fetch its own data.
- **`components/forms/`** is the only place that touches `react-hook-form`, `zod`, and Server Actions. Forms are domain-shaped components.
- **`lib/actions/`** is the only place with `"use server"` directives. Each action: parse → validate (Zod) → check rate-limit → call email/webhook → `revalidateTag` if needed → return `{ ok, errors }`.
- **`lib/validation/`** is the Zod schema source of truth. Schemas are reused by both client (RHF `zodResolver`) and server (action handler).
- **`content/`** is the editorial source of truth. Validated by a build-time script that fails the build on missing frontmatter.
- **`styles/tokens.css`** holds the brand color, type, and spacing scales as CSS variables. Tailwind v4's `@theme` block references them.

DRY principle in action: every brand-color value lives in `tokens.css`. No hex literals in components. A theme swap is a one-file change.

---

## 4. Form & lead-flow architecture

### 4.1 Submission flow

```
User fills form
  → react-hook-form validates client-side with zodResolver
  → onSubmit posts to a Server Action via <form action={action}>
  → Server Action:
      1. Re-validates payload with the same Zod schema
      2. Checks Turnstile token (or honeypot)
      3. Rate-limits per IP + per email (Vercel KV or Upstash Redis)
      4. Renders React Email template
      5. Sends via Resend → sales@oatmagic.in
      6. Sends a Slack notification (webhook)
      7. Logs structured event { type: 'lead', source, formType } to Axiom
      8. Returns { ok: true, leadId } to the client
  → Client shows success state, fires analytics event `form_submit`
```

### 4.2 Validation strategy

- **Schema location:** `lib/validation/{quote,sample,distributor,contact}.ts`
- **Shape:** Strict Zod object with refinements (e.g., monthly volume must be > minimum for "bulk" path).
- **Reuse:** The same schema runs in the browser (RHF `zodResolver`) and in the Server Action (`schema.safeParse`). Type is inferred once via `z.infer`.
- **Server-side enforcement:** Even if a malicious client skips client validation, the server re-validates before sending email. Any parse failure returns a generic `400 Bad Request` with no payload echo (no schema oracle).

### 4.3 Submission destinations

**Recommended v1:**
- **Email via Resend** to `sales@oatmagic.in` — primary lead delivery. Works on day 1, requires zero CRM setup.
- **Slack webhook** to `#leads` channel — instant notification for sales. Rendered from the same React Email template with a Slack-friendly subject line.
- **Notion as a stop-gap CRM** — every lead is appended to a Notion database via the Notion API. This gives the sales team a queryable view (filter by source, country, monthly volume) without committing to a CRM.

**Why Notion as v1 CRM:**
- Zero cost; the team already uses it.
- Schema is editable without a migration; fields can be added per learnings.
- API is well-documented and rate limits are generous at our volume.
- A real CRM (HubSpot / Pipedrive / Zoho) can be slotted in by replacing the Notion adapter in `lib/crm/notion.ts` with a HubSpot/Pipedrive adapter.

### 4.4 Spam protection

**Recommendation:** **Cloudflare Turnstile** (invisible mode) for all public forms. Honeypot as a backup.

- **Why Turnstile over hCaptcha:** Turnstile is free, integrates with Cloudflare (which already fronts the DNS for many teams), and the "invisible" mode means zero UX cost. hCaptcha adds a checkbox interaction and charges above free tier volume.
- **Why not reCAPTCHA:** Privacy reputation is worse; UI is heavier; Google-account bias concerns.
- **Why not pure honeypot:** Honeypots catch naive bots but miss targeted spam. Use as a backup layer.
- **Implementation:** Server Action calls `https://challenges.cloudflare.com/turnstile/v0/siteverify` with the token; failure → reject the submission.

### 4.5 Rate limiting

- **Tool:** Vercel KV (or Upstash Redis) at the edge.
- **Limit:** 5 submissions per IP per hour per form type; 20 per email per 24h across all forms.
- **Storage:** Sliding window in Redis. On limit hit, return a generic 429 with no detail.

### 4.6 Server Action vs API route for forms

**Recommendation: Server Action** as the default. Use API route (`app/api/...`) only when:
- The endpoint is hit by a third party (webhooks, CRM sync, marketing platform).
- The endpoint must stream or return non-JSON (e.g., a CSV download).
- The endpoint needs public, documented URL stability.

**Why Server Action for forms:**
- Built-in CSRF/origin protection (Next.js checks the `Origin` header).
- Progressive enhancement: a `<form action={serverAction}>` works without JS.
- Type-safe end-to-end via TypeScript inference.
- No need to write a fetch wrapper on the form side.

---

## 5. Performance engineering

### 5.1 Rendering strategy
- **Static (SSG):** Home, about, product list, blog index, legal pages. Built at `next build`.
- **ISR:** Product detail pages, spec sheets, blog posts. `revalidate: 3600` (1h) plus on-demand `revalidateTag('product:{slug}')` triggered by a CMS webhook.
- **Dynamic:** Quote, sample, distributor, contact pages. Rendered on demand, but the page chrome is cached separately at the layout level via PPR (Partial Prerendering, stable in 2026).

### 5.2 Cache strategy
- `Cache-Control: public, max-age=300, s-maxage=3600, stale-while-revalidate=86400` on static + ISR pages.
- `Cache-Control: private, no-store` on form pages.
- Tag-based invalidation: each `fetch` call tags its resource (`['products', 'products:slug']`); the CMS adapter exposes `revalidateTag` calls via `app/api/revalidate/route.ts` (webhook-receiver only).

### 5.3 Image optimization
- All images via `next/image`. AVIF > WebP > JPEG auto-selection by the optimizer.
- `sizes` declared per breakpoint on every `<Image>`. No `fill` on hero images — width/height known.
- Above-the-fold images: `priority`. Below-the-fold: lazy (default).
- LCP target: a single hero image, `priority`, `fetchPriority="high"`, served from the CDN edge closest to the user.

### 5.4 Font optimization
- `next/font` with `display: 'swap'`.
- `preload: true` only for the hero font weight + style.
- Subset to Latin-Ext; fallback metric overrides (`size-adjust`, `ascent-override`) tuned in `globals.css` to minimize CLS.

### 5.5 JS budget per route
- **Hard caps (gzipped, transferred):**
  - Home: 90 KB
  - Product detail: 80 KB
  - Blog post: 70 KB
  - Quote form: 110 KB (form lib + Zod)
  - Legal pages: 30 KB
- Enforced via `@next/bundle-analyzer` in CI; PR fails if a route exceeds its cap.

### 5.6 Third-party script strategy
- **Allowlist:** Only scripts that have a documented conversion impact. At v1: Resend (no client script), Turnstile (loaded async with `defer`), the chosen analytics script (loaded after consent).
- **Facades:** For YouTube/Map embeds, use `next-thumbs` style facades that load the actual iframe only on click.
- **Consent gate:** All non-essential scripts (analytics, marketing pixels) load only after the cookie consent state is "accepted."

### 5.7 Bundle analysis
- **Tool:** `@next/bundle-analyzer` run on every PR.
- **Threshold:** Bundle delta must be < 5% per route per PR. Larger deltas require a justification comment in the PR description.

---

## 6. Security engineering

### 6.1 HTTP security headers (set via `next.config.ts` headers + middleware)

| Header | Value | Reason |
| --- | --- | --- |
| `Content-Security-Policy` | `default-src 'self'; img-src 'self' https://cdn.sanity.io data:; script-src 'self' https://challenges.cloudflare.com 'sha256-...inline'; style-src 'self' 'unsafe-inline'; connect-src 'self' https://*.ingest.sentry.io https://plausible.io; frame-src https://challenges.cloudflare.com; base-uri 'self'; form-action 'self'; frame-ancestors 'none'` | Strict CSP, allowlisted origins, no eval |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | HSTS with preload, 2-year max-age |
| `X-Frame-Options` | `DENY` | Clickjacking; also covered by `frame-ancestors 'none'` in CSP |
| `X-Content-Type-Options` | `nosniff` | Prevent MIME sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Send referrer only on same-origin or strict-origin downgrade |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), interest-cohort=()` | Disable unused powerful features |
| `Cross-Origin-Opener-Policy` | `same-origin` | Isolation against cross-window attacks |
| `Cross-Origin-Resource-Policy` | `same-origin` | Block cross-origin embedding of our resources |

### 6.2 Form input validation + sanitization
- All input re-validated server-side via Zod. Anything not in the schema is stripped or rejected.
- Email HTML rendered by Resend's React Email is auto-escaped; we do not pass user HTML.
- Markdown from blog content is rendered with `remark` + `rehype-sanitize` to strip `<script>`, `javascript:` URLs, etc.

### 6.3 CSRF posture
- Server Actions check the `Origin` header against a server-side allowlist. If the origin does not match, the action throws.
- SameSite=Lax cookies (none used at v1).
- API routes under `/app/api/revalidate` require a shared secret header.

### 6.4 Environment variables
- `NEXT_PUBLIC_*` only for values safe to ship to the client (e.g., the Plausible domain).
- Server-only secrets (Resend API key, Turnstile secret, Notion key, Sentry DSN) live in Vercel env vars, never in repo.
- `.env.example` committed; `.env.local` in `.gitignore`.

### 6.5 Secret handling
- All secrets via Vercel Environment Variables. No secret in the codebase, ever.
- Rotate quarterly via a checklist in the runbook.

### 6.6 Bot detection
- Cloudflare Turnstile on all public forms (primary).
- Edge middleware returns 404 for requests with no User-Agent and no Accept header.
- Rate-limit + IP reputation on the email-sending path.

---

## 7. SEO / metadata / structured data

### 7.1 Metadata strategy
- **Static `metadata` export:** Home, about, products index, legal pages.
- **`generateMetadata`:** Product detail (from MDX frontmatter `title`, `description`, `ogImage`), blog posts, spec sheets.
- **`metadataBase`:** Set at the root layout to absolute production URL.
- **Title template:** `%s | OatMagic` set at root layout.

### 7.2 Open Graph + Twitter
- Every route has `openGraph: { title, description, images: [{ url, width, height, alt }] }` and `twitter: { card: 'summary_large_image', ... }`.
- OG images are generated dynamically via `opengraph-image.tsx` at `/about`, `/products/[slug]`, `/blog/[slug]`. For static pages, a single `/og.png` is used.

### 7.3 Schema.org (JSON-LD)
At v1, the following types:
- **`Organization`** — emitted on every page via the root layout (company name, logo, contactPoint, sameAs).
- **`WebSite`** + `SearchAction` — on home (the site search is only the product filter, but we declare it for future use).
- **`Product`** — on `/products/[slug]`.
- **`FAQPage`** — on `/about` and product pages that have an FAQ section.
- **`BreadcrumbList`** — on every nested page via a shared `<Breadcrumbs />` component.

We explicitly do NOT emit `Review`/`AggregateRating` at v1 — we do not have first-party verified review infrastructure.

### 7.4 Sitemap + robots
- `app/sitemap.ts` returns a dynamic sitemap listing all marketing routes, products, spec sheets, and blog posts.
- `app/robots.ts` allows all user-agents, points to sitemap, blocks `/api/`.
- We use the built-in Next.js sitemap generator rather than `next-sitemap` to avoid an extra build dep.

### 7.5 Canonical
- Every page sets `alternates: { canonical: '/absolute-url' }`.
- The home page canonical is always `https://oatmagic.in/` (no trailing slash variant).

---

## 8. Error handling

- **`error.tsx`** at the root and per route group — must include a Sentry capture call and a "try again" client action.
- **`global-error.tsx`** at the root — minimal HTML, link to status page.
- **`not-found.tsx`** — branded 404 with three CTAs (home, products, contact).
- **Logging forwarder:** Vercel logs + Sentry. No Datadog at v1.
- **User-facing messaging:** "Something went wrong on our end. Our team has been notified." Never echo stack traces.
- **Status page:** Single static page (`/status`) with a simple RSS feed; optionally Statuspage.io later.

---

## 9. Environment & config

### 9.1 Recommended env vars

```
# Public (NEXT_PUBLIC_*)
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_ANALYTICS_DOMAIN=
NEXT_PUBLIC_ANALYTICS_SCRIPT_SRC=

# Server only
RESEND_API_KEY=
EMAIL_FROM=
EMAIL_TO_SALES=
SLACK_LEADS_WEBHOOK=
NOTION_API_KEY=
NOTION_LEADS_DB_ID=
TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
SENTRY_DSN=
KV_URL=                 # Vercel KV / Upstash
REVALIDATE_SECRET=      # CMS webhook auth
ADMIN_BASIC_AUTH_USER=
ADMIN_BASIC_AUTH_PASS=
```

### 9.2 Three-environment topology
- **Preview:** Per-PR Vercel preview URL. Isolated env vars (Turnstile test keys, Notion sandbox DB, Slack `#leads-preview`).
- **Production:** `oatmagic.in`. Production keys.
- **Local:** `.env.local`. Same keys as preview but pointing at localhost-emulated resources where possible.

We intentionally do **not** run a separate "staging" — Vercel preview URLs serve that role at near-zero cost.

### 9.3 Feature flags
- **Recommendation: none at v1.** Use environment variables for behavior switches (e.g., `FEATURE_NEW_HERO_COPY=1`).
- **Why not Vercel Edge Config:** YAGNI for a 5-page site.
- **Why not LaunchDarkly:** Pure overhead at v1.

---

## 10. Dependency posture

### 10.1 Curated dependency list (v1)

**Runtime:**
- `next` (15.x)
- `react`, `react-dom` (19.x as bundled)
- `typescript` (5.6+)
- `tailwindcss` (v4)
- `@tailwindcss/postcss`
- `motion` (formerly framer-motion)
- `lucide-react`
- `react-hook-form`
- `zod`
- `@hookform/resolvers`
- `next-mdx-remote` (or `velite`)
- `rehype-sanitize`, `remark-gfm`
- `resend`, `react-email` components
- `@upstash/ratelimit`, `@upstash/redis` (or Vercel KV SDK)
- `next/font` (built-in)

**Dev:**
- `eslint`, `eslint-config-next`
- `prettier`, `prettier-plugin-tailwindcss`
- `@next/bundle-analyzer`
- `vitest` + `@testing-library/react` (unit tests for lib/)
- `playwright` (e2e for forms + critical pages)
- `lighthouse-ci` (perf budgets)

### 10.2 Explicit "we will NOT add" list
- **State libraries** (`zustand`, `redux`, `jotai`, `mobx`). The site has no global state.
- **RSC state libs** (`react-server-components-*, next-cache-toolkit`). We use Next's native caching.
- **CSS-in-JS** (`styled-components`, `emotion`, `vanilla-extract`). Runtime cost on RSC, no benefit.
- **Animation libs beyond Motion** (`gsap`, `lottie-web`, `@react-spring/web`). Replaced by Motion or CSS.
- **Client data libs** (`swr`, `react-query`, `@tanstack/react-query`). Server Components fetch.
- **Form libs beyond RHF + Zod** (`formik`, `react-final-form`, `conform`). RHF is sufficient.
- **Auth providers** (`next-auth`, `clerk`, `auth0`). The site has no user accounts at v1.
- **i18n libs** (`next-intl`, `next-i18next`). v1 is English-only. Reconsider when we add Hindi.
- **Marketing tag managers** (`google-tag-manager`, `segment`). Direct script loads instead.

### 10.3 Versioning policy
- Pin Next.js, React, and Tailwind to exact minor versions; patch updates auto via Dependabot.
- Monthly `npm audit` review; high/critical CVEs patched within 24h.
- Major-version bumps evaluated against a checklist (bundle size, RSC compat, breaking changes) before merging.

---

## 11. Decision log

### Decision 11.1 — Use App Router
- **Recommendation:** Next.js App Router on `next@15`.
- **Evidence:** Next.js docs (https://nextjs.org/docs/app) position App Router as the recommended path for new projects in 2026. Pages Router is in maintenance.
- **Alternative considered:** Pages Router (`pages/`).
- **Why rejected:** Lacks streaming RSC, native metadata streaming, and `next/form`. Larger client bundle by default. No new feature investment.

### Decision 11.2 — TypeScript strict
- **Recommendation:** TS strict + `noUncheckedIndexedAccess` + `exactOptionalPropertyTypes`.
- **Evidence:** Lead-capture forms are an integrity-sensitive surface; type holes become security holes.
- **Alternative considered:** Loose TS.
- **Why rejected:** Loses the type-safety advantage; Zod inferred types become advisory rather than enforced.

### Decision 11.3 — Tailwind v4
- **Recommendation:** Tailwind CSS v4 with CSS-first `@theme` config.
- **Evidence:** Tailwind v4's oxide engine is significantly faster on cold builds; CSS-first config co-locates tokens with usage.
- **Alternative considered:** CSS Modules + a token file.
- **Why rejected:** Higher per-component ceremony; weaker co-location of design decisions with markup.
- **Alternative considered:** styled-components / emotion.
- **Why rejected:** Runtime CSS-in-JS adds JS cost; cannot run in Server Components.

### Decision 11.4 — Server Components by default
- **Recommendation:** RSC everywhere except explicit interactive islands.
- **Evidence:** Marketing pages have no state. Hydration cost is wasted for static content.
- **Alternative considered:** Pages Router with `getStaticProps`.
- **Why rejected:** Larger client bundle; no streaming.

### Decision 11.5 — React Hook Form + Zod + Server Actions
- **Recommendation:** `react-hook-form` + `zod` + Server Action.
- **Evidence:** Multi-step quote form requires state, conditional fields, cross-field validation. Server Actions give CSRF + type safety.
- **Alternative considered:** Native `<form action={serverAction}>` only.
- **Why rejected:** No state for multi-step UX.
- **Alternative considered:** RHF posting to `/api/...`.
- **Why rejected:** Loses Server Action origin check and progressive enhancement.

### Decision 11.6 — Static + ISR rendering
- **Recommendation:** SSG for marketing/legal, ISR for content-heavy dynamic routes, dynamic for forms.
- **Evidence:** Most pages have no per-request data; ISR gives CMS-editability without per-request cost.
- **Alternative considered:** Full SSR.
- **Why rejected:** Higher compute, no caching benefit.

### Decision 11.7 — Resend for transactional email
- **Recommendation:** Resend + React Email.
- **Evidence:** React Email DX is best-in-class for a small team. Deliverability at our volume is equivalent to Postmark.
- **Alternative considered:** Postmark.
- **Why rejected:** No React Email equivalent; not enough volume difference to justify.
- **Alternative considered:** AWS SES.
- **Why rejected:** SES requires dedicated-IP reputation management; engineering cost exceeds savings at v1.

### Decision 11.8 — MDX as v1 CMS
- **Recommendation:** MDX files in `/content/` checked into Git.
- **Evidence:** Small content set (~30 pages). Schema is mostly text + image + table. Frontmatter Zod-validated at build.
- **Alternative considered:** Sanity / Contentful / Payload.
- **Why rejected:** Vendor + license + preview env + per-seat cost with no immediate benefit at this scale.
- **Alternative considered:** TinaCMS / Decap CMS.
- **Why rejected:** "Headless on Git" still adds editor-side complexity; for 5 contributors, Notion-to-MDX is enough.

### Decision 11.9 — Vercel hosting
- **Recommendation:** Vercel.
- **Evidence:** Best-in-class Next.js integration; preview deploys per PR; CDN at the edge.
- **Alternative considered:** Self-hosted Node + Cloudflare.
- **Why rejected:** Operational cost higher for this team size.

### Decision 11.10 — Sentry for error tracking
- **Recommendation:** Sentry for client + server, source maps uploaded per build.
- **Evidence:** Mature Next.js SDK; covers Server Actions and edge runtime; free tier sufficient at v1.
- **Alternative considered:** Rollbar / Highlight.io.
- **Why rejected:** Less mature Next.js integration; or session-replay PII concerns.

### Decision 11.11 — Cloudflare Turnstile for spam
- **Recommendation:** Turnstile invisible + honeypot fallback.
- **Evidence:** Free, no UX cost, strong bot resistance.
- **Alternative considered:** hCaptcha.
- **Why rejected:** Heavier UX, costs above free tier.
- **Alternative considered:** Pure honeypot.
- **Why rejected:** Catches naive bots only.

### Decision 11.12 — Notion as stop-gap CRM
- **Recommendation:** Append every lead to a Notion DB via the Notion API.
- **Evidence:** Team already uses Notion; zero cost; schema-flexible.
- **Alternative considered:** HubSpot / Pipedrive at v1.
- **Why rejected:** License cost + per-seat overhead; not justified at <50 leads/month.

### Decision 11.13 — Built-in `app/sitemap.ts` over `next-sitemap`
- **Recommendation:** Native Next.js sitemap + robots via `app/sitemap.ts` / `app/robots.ts`.
- **Evidence:** App Router supports this natively since 13.3; one fewer dependency.
- **Alternative considered:** `next-sitemap` post-build script.
- **Why rejected:** Extra build step, extra dep, no feature we need.

### Decision 11.14 — No state library, no client cache, no CSS-in-JS
- **Recommendation:** Explicit "do not add" list (see §10.2).
- **Evidence:** All three categories add bundle weight for problems we don't have at v1.
- **Alternative considered:** Allow as-needed.
- **Why rejected:** YAGNI; every dep added at v1 must be maintained for the life of the site.

---

**End of File 1.**

For performance, accessibility, and security detail see `12_performance_accessibility_security.md`. For analytics and KPI strategy see `13_analytics_strategy.md`.