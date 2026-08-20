# OatMagic — Analytics Strategy (Phase 1: Research)

> **Companion to:** `10_nextjs_technical_architecture.md`, `12_performance_accessibility_security.md`
> **Scope:** Layered analytics, event taxonomy, conversion funnel, privacy posture, KPI list, A/B testing, decision log.
> **Date:** 2026-08-20

Analytics on a B2B oat-milk site has one job: **tell us whether the marketing surface is converting qualified intent into qualified leads.** Everything else — vanity traffic, time on site, social shares — is noise unless it correlates with that single outcome.

---

## 1. The job of analytics on this site

**Principle:** Track what informs decisions. Reject vanity metrics.

The decisions we want analytics to inform:
1. Which channels drive qualified leads (vs unqualified traffic)?
2. Which pages make buyers bounce before they reach a form?
3. Where do form users abandon (which step, which field)?
4. Are WhatsApp CTAs cannibalizing form submissions, or supplementing them?
5. Which product pages and which spec sheets actually get downloaded?
6. Are the comparison flows converting?

Vanity metrics we explicitly reject: raw pageview counts, average session duration, "engagement" scores, social shares.

---

## 2. Layered analytics recommendations

Five layers, each with a specific decision to make.

### 2.1 Privacy-respecting web analytics — Plausible

**Recommendation:** Plausible Analytics (self-hosted or cloud) as the primary web analytics tool.

- **Why Plausible over GA4:** Plausible is ~1 KB, cookie-less (uses daily-rotating salt + hashed IP), GDPR/DPDP-ready out of the box, and surfaces only the metrics that matter for a B2B site. GA4 is free but is a 45+ KB script, requires a consent banner before it can track, and surfaces 200+ dimensions of which 195% are noise.
- **Why Plausible over Fathom:** Functionally similar; Plausible's UI is slightly better for funnel events and the self-hosted version is cheaper at scale.
- **Why Plausible over Umami:** Plausible has better-maintained docs and a hosted option; Umami is excellent for self-hosters but the team lacks ops bandwidth to maintain a DB.
- **Why not GA4:** See above. Also: GA4's data export to BigQuery is interesting at scale but irrelevant at v1 volume.

### 2.2 Behavior analytics — none at v1 (deliberate)

**Recommendation:** No behavior analytics at v1 (no Hotjar, no Microsoft Clarity, no PostHog session replay).

- **Why:** Session replay tools inevitably capture PII (form fields mid-typing, email contents). For a lead-capture site, the privacy risk outweighs the funnel insight. We can reconstruct the funnel from analytics events alone (form_view, form_step_complete, form_submit, form_error).
- **When to reconsider:** If we run an experiment with unclear results and need to see *why* users dropped off. Then evaluate PostHog (self-hosted) with explicit PII masking.

### 2.3 Form analytics — built-in via events (no third-party tool)

**Recommendation:** No dedicated form-analytics tool. Instead, the multi-step quote form fires structured events at each step transition (`quote_form_step_complete` with `step` and `step_index`). Aggregating these events gives us the funnel.

- **Why:** A dedicated form-analytics tool (e.g., Inspectlet for forms, Zuko.io) is yet another script. The custom events cost us ~50 LOC and give us identical insight.

### 2.4 Marketing pixels — installed only when campaigns exist

**Recommendation:** No pixels at v1. When a paid campaign launches, install:
- Meta Pixel (Facebook + Instagram) — for paid social.
- LinkedIn Insight Tag — for LinkedIn ads.
- Google Ads conversion tag — for search ads.

Each loaded only after consent and only on the relevant landing pages.

- **Why:** Pixels add 30–80 KB per vendor and are pure performance/privacy cost when not running active campaigns.

### 2.5 CRM-friendly lead capture — Resend + Slack + Notion

Covered in File 1 §4.3. The analytics layer treats every successful form submit as a `lead_captured` event with `{ formType, source, country, monthlyVolume }`. This event feeds the KPI dashboard but the lead itself lives in Notion.

---

## 3. Event taxonomy

Every event below is implemented via a `track(eventName, payload)` helper in `lib/analytics/track.ts`. Server-side events (form submissions) are recorded from inside the Server Action; client-side events are recorded from event handlers. All events respect consent state (no analytics events before consent is "accepted").

| Event | Trigger | Payload | Privacy |
| --- | --- | --- | --- |
| `page_view` | Client-side on every route change | `{ path, title, referrer_category }` | No PII; referrer is bucketed (`google`, `linkedin`, `direct`, `other`) |
| `cta_click` | Any primary CTA button | `{ label, location, destination }` | `label` is a code, not the button text |
| `whatsapp_click` | Click on a WhatsApp link | `{ location, label }` | Location = page slug + section id |
| `phone_click` | Click on a phone link | `{ location }` | Phone number itself not included |
| `email_click` | Click on `mailto:` | `{ location }` | Email not included |
| `quote_form_view` | Quote page becomes visible | `{ source }` | Source = UTM source if present |
| `quote_form_step_complete` | User advances to next step | `{ step_index, step_name, time_on_step_ms }` | None |
| `quote_form_submit` | Submit button pressed + Server Action returns ok | `{ lead_id, step_count }` | Lead ID is a UUID; no PII |
| `quote_form_error` | Server Action returns validation error | `{ error_code, step_index }` | Error codes are enumerated, not free-text |
| `sample_form_view` | Sample page becomes visible | `{ source }` | None |
| `sample_form_step_complete` | Each step | `{ step_index }` | None |
| `sample_form_submit` | Successful submission | `{ lead_id }` | UUID only |
| `sample_form_error` | Validation failure | `{ error_code }` | None |
| `distributor_form_view` | Distributor page | `{ source }` | None |
| `distributor_form_submit` | Successful | `{ lead_id, country }` | Country is non-PII |
| `distributor_form_error` | Validation failure | `{ error_code }` | None |
| `spec_sheet_download` | Click on a spec sheet PDF link | `{ product_slug, format }` | None |
| `product_view` | Product detail page mount | `{ product_slug, source }` | None |
| `product_compare_used` | User adds ≥ 2 products to the comparison | `{ product_slugs: string[] }` | None |
| `outbound_link` | Click on any external link | `{ destination_category }` | Domain bucketed, not raw URL |
| `scroll_depth` | 25 / 50 / 75 / 100% of page scrolled | `{ depth, page_slug }` | None |
| `consent_update` | User accepts/declines analytics | `{ decision, category }` | None |

Total events: ~22. Small enough to remember; large enough to be useful.

### Privacy rules
- Never include free-text user input in event payloads (it can leak PII into a downstream tool).
- Hash any identifier that is itself PII (lead IDs are UUIDs generated at submission, so this is naturally handled).
- Strip URL query params that may contain PII (e.g., `?email=...` UTM misuse).

---

## 4. Conversion funnel analytics

The funnel is the spine of the analytics strategy. Six stages; each transition has a defined event.

```
1. Visitor          page_view (any)
       │
       ▼
2. Product interest product_view | spec_sheet_download | product_compare_used
       │
       ▼
3. Form start       quote_form_view | sample_form_view | distributor_form_view
       │
       ▼
4. Form progress    quote_form_step_complete (any step)
       │
       ▼
5. Form complete    quote_form_submit | sample_form_submit | distributor_form_submit
       │
       ▼
6. Lead received    (server-side) email_delivered | notion_row_created | slack_notified
```

Each transition is tracked with the events listed. The funnel is computed in the analytics dashboard:

- Stage 1 → 2 rate: % of visitors who show product interest.
- Stage 2 → 3 rate: % of interested visitors who start a form.
- Stage 3 → 4 rate: % of form-starters who advance past step 1 (a quality proxy — bounced-early visitors are unqualified).
- Stage 4 → 5 rate: % of form-progressers who submit.
- Stage 5 → 6 rate: % of submits that successfully land in Notion + email + Slack.

The 6th stage is operational — a drop here means a broken pipe (Resend outage, Notion API down).

**WhatsApp shortcut:** WhatsApp clicks are tracked separately, not folded into the funnel. Their ratio to form submissions is its own KPI (`whatsapp_to_form_ratio`) because WhatsApp is a different buyer journey — typically smaller-volume, faster-moving — and conflating them with the quote-form funnel would distort it.

---

## 5. Privacy & consent

### 5.1 Consent posture

**Granular categories:**
- **Essential** — always on (session cookies for CSRF, rate-limit storage).
- **Analytics** — opt-in (Plausible is cookie-less, but we still respect the banner's "reject" state by not loading the script).
- **Marketing** — opt-in (no pixels at v1; reserve the slot for future Meta/LinkedIn pixels).

The banner defaults to "essential only" on first visit. Region-aware (see 5.2).

### 5.2 Region-specific posture

| Region | Banner behavior | Notes |
| --- | --- | --- |
| EU + UK | Always show banner on first visit | GDPR |
| California, Virginia, Colorado, Connecticut, Utah, Texas | "Do Not Sell or Share" link in footer | CCPA/CPRA + state laws |
| India (DPDP Act) | Show banner; consent required for analytics | DPDP |
| Rest of world | Show banner on first visit (defensive) | Low cost; future-proof |

Detection: middleware inspects the request's country via Vercel's `request.geo.country` and the `Accept-Language` header.

### 5.3 Data retention

- **Plausible:** 90 days of raw event data; aggregated rollups retained indefinitely.
- **Server logs (Axiom):** 30 days.
- **Lead data (Notion):** 24 months then archived.
- **Cookies:** Essential only; no analytics cookies.

### 5.4 Anonymization

- Plausible is cookie-less and hashes the daily-rotating salt + IP; no raw IP ever leaves the user's device.
- Server logs hash IP with a per-environment salt before logging.
- Marketing pixels (when added) must be configured server-side (via Conversion API) where possible to avoid leaking client IP.

---

## 6. Dashboards / KPI list

Weekly monitoring dashboard — 10 KPIs the founder + sales lead check every Monday.

| # | KPI | Definition | Target |
| --- | --- | --- | --- |
| 1 | Weekly qualified leads | count of `*_form_submit` with successful server-side processing | trending +20%/month |
| 2 | Conversion rate by source | (leads / visitors) per `utm_source` | per-channel baseline tracked |
| 3 | Top exit pages | pages with highest `last_pageview` ratio before no further events | < 30% for /quote |
| 4 | Form completion rate | `*_form_submit` / `*_form_view` | > 40% for /quote |
| 5 | Step abandonment (quote form) | per-step drop-off from `quote_form_step_complete` | identify worst step, fix |
| 6 | WhatsApp-to-form ratio | `whatsapp_click` / `*_form_submit` | baseline + trend |
| 7 | Spec sheet downloads | count of `spec_sheet_download` per product | identify highest-intent products |
| 8 | Top-of-funnel traffic | unique visitors by `utm_source` | diversification goal (no > 50% from one source) |
| 9 | Mobile vs desktop lead share | share of leads from mobile UAs | match traffic share |
| 10 | Time-to-lead | seconds from `page_view` to first `*_form_submit` per session | median < 5 minutes |
| 11 | Lead → qualified rate | (sales-marked qualified leads / total leads) | sales-team-owned; trend matters |
| 12 | Cost per lead (when campaigns run) | ad spend / leads | compare to LTV proxy |

These are the only weekly KPIs. Anything else is a "drill in" view, not a weekly check.

---

## 7. A/B testing & experimentation

**Recommendation: No A/B testing platform at v1.** Ship, measure, learn from the analytics above.

- **Why:** A/B testing platforms (VWO, Optimizely, GrowthBook) are useful when traffic is high enough that an A/B test reaches significance in days, not weeks. At OatMagic's v1 volume (<10k visitors/month), most A/B tests would take months to reach power — and during those months the test itself slows the site (FOOC — flicker of original content).
- **When to introduce:** When traffic exceeds 50k visitors/month AND we have ≥ 3 competing hypotheses we cannot disambiguate with analytics alone. At that point, evaluate GrowthBook (self-hostable, lightweight) over VWO/Optimizely.

In the meantime, we can still run "manual" experiments: ship variant A, wait, ship variant B, compare post-period metrics. Slower than a real A/B tool but no extra dep.

---

## 8. Decision log

### D1 — Plausible over GA4
- **Recommendation:** Plausible Analytics.
- **Evidence:** ~1 KB script, cookie-less, GDPR/DPDP-ready, surfaces only the metrics that matter.
- **Alternative considered:** GA4.
- **Why rejected:** 45+ KB script, consent gating, 200+ dimensions of mostly noise.

### D2 — Plausible over Fathom / Umami
- **Recommendation:** Plausible.
- **Evidence:** Best UI for funnel events; cloud option avoids self-host ops burden; self-host option for cost-control later.
- **Alternative considered:** Fathom.
- **Why rejected:** UI is slightly behind on funnel events.
- **Alternative considered:** Umami.
- **Why rejected:** Team lacks ops bandwidth to maintain a database.

### D3 — No behavior analytics at v1
- **Recommendation:** No Hotjar, no Clarity, no PostHog session replay at v1.
- **Evidence:** Session replay tools capture PII from form fields mid-typing. The lead-capture form is the highest-risk surface.
- **Alternative considered:** Hotjar with PII masking.
- **Why rejected:** PII masking is best-effort, not guaranteed. The funnel is reconstructible from events.
- **When to revisit:** PostHog (self-hosted) when an experiment result is ambiguous.

### D4 — Custom event taxonomy for form analytics (no third-party)
- **Recommendation:** Instrument form_step_complete events; aggregate for funnel.
- **Evidence:** ~50 LOC + the events listed in §3 give identical insight to Inspectlet/Zuko at zero script cost.
- **Alternative considered:** Inspectlet for forms.
- **Why rejected:** Extra script, extra privacy review surface, no incremental insight.

### D5 — Granular cookie consent with essential-only default
- **Recommendation:** Granular banner (essential / analytics / marketing), essential-only default.
- **Evidence:** GDPR + DPDP require explicit consent for non-essential processing; the cost of a banner is small.
- **Alternative considered:** Opt-out (analytics on by default).
- **Why rejected:** Non-compliant with EU GDPR.
- **Alternative considered:** No banner at all.
- **Why rejected:** Non-compliant everywhere.

### D6 — Custom 1 KB banner (no third-party CMP)
- **Recommendation:** In-house banner component.
- **Evidence:** Avoids CMP-script bloat and the privacy concerns of CMPs themselves.
- **Alternative considered:** OneTrust / Cookiebot / Osano.
- **Why rejected:** License cost + JS weight + their own data collection.

### D7 — IP hashing in server logs
- **Recommendation:** Hash IP with per-env salt before logging.
- **Evidence:** GDPR data-minimization; rate-limit still works against the hash.
- **Alternative considered:** Raw IP logging.
- **Why rejected:** Direct PII; not needed for the operational signal.

### D8 — No A/B testing at v1
- **Recommendation:** No experimentation platform.
- **Evidence:** v1 traffic is too low for fast A/B significance; platform adds bundle weight + FOOC risk.
- **Alternative considered:** VWO / Optimizely / GrowthBook.
- **Why rejected:** YAGNI; revisit at >50k visitors/month.

### D9 — Server-side lead-capture event recording
- **Recommendation:** Lead events (`*_form_submit`, `*_form_error`) are recorded inside the Server Action, not in client handlers.
- **Evidence:** Client events can be blocked by ad-blockers; server events cannot. The lead event must be reliable.
- **Alternative considered:** Client-only `onSubmit` handler.
- **Why rejected:** Undercounting by 10–30% due to ad-blockers.

### D10 — Daily KPI dashboard, not real-time
- **Recommendation:** Daily-refreshed dashboard reviewed weekly.
- **Evidence:** A B2B site with <10k visitors/month does not benefit from real-time monitoring; weekly cadence prevents premature optimization.
- **Alternative considered:** Real-time dashboard (Datadog/Grafana).
- **Why rejected:** Cost + attention overhead with no actionable benefit.

---

**End of File 3.**

For the architecture that implements this analytics layer see `10_nextjs_technical_architecture.md`. For the performance and privacy constraints that shape it see `12_performance_accessibility_security.md`.

---

## Sources cited across all three files

- Next.js App Router documentation — https://nextjs.org/docs/app
- Web Vitals / LCP thresholds — https://web.dev/articles/lcp
- WCAG 2.2 new criteria — https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- Tailwind CSS v4 — https://tailwindcss.com/blog/tailwindcss-v4-alpha (and later stable docs)
- Cloudflare Turnstile — https://www.cloudflare.com/products/turnstile/
- Resend + React Email — https://resend.com/docs
- Plausible Analytics — https://plausible.io/docs