# OatMagic — Risks, Unknowns, Assumptions, and Sequencing

> **Purpose:** Surface everything we don't know, everything that could go wrong, and the order in which work depends on other work. This is the cautionary companion to `15_questions_decision_log_requirements.md` and the supporting doc for `17_final_concept_roadmap.md`.
> **Status:** Synthesis draft v1. All entries below are intended to be reviewed with the business owner before launch.

---

## 1. Unknowns Inventory

> Every unknown listed here is blocking somewhere. The "Can we build without it?" column is the honest answer. If we can produce a launchable site without it, we use the placeholder strategy. If we cannot, the unknown is genuinely P0.

| # | Unknown | Why it matters | Who should answer | Can we build without it? | Temporary placeholder strategy |
|---|---|---|---|---|---|
| U-01 | Is the "OatMagic" name final, and is the domain available? | Domain + brand lock-in | Suhas | No — blocks SSL/DNS | Assume yes; parallel-track GoDaddy/Namecheap search |
| U-02 | Brand assets (logo, palette, type) | Visual identity | Brand owner / agency | No — blocks above-the-fold | Placeholder + neutral tokens; swap on delivery |
| U-03 | WhatsApp number ownership | All CTAs | Sales DRI | No — blocks every page | "WhatsApp link" with placeholder number validated in week 1 |
| U-04 | Email receiving inbox (sales@, hello@) | Form routing | Sales DRI | No — blocks lead routing | "hello@oatmagic.com" with forwarding; verify deliverability |
| U-05 | SKU list confirmed | Products / sitemap / forms | Product owner | No — blocks product pages | 3 SKUs ("Original", "Barista", "Unsweetened") pre-agreed |
| U-06 | Pack sizes + formats | Bulk page / spec sheet | Operations | Yes — with placeholder | "1L, 5L, IBC on request" |
| U-07 | Nutritional composition per SKU | Spec sheet / product page | R&D | Yes — with placeholder | "Approx 47 kcal / 100 ml — full panel on spec sheet" |
| U-08 | Allergen + vegan claim | Trust strip | R&D | Yes — with placeholder | "Contains oats — manufactured in a nut-free facility" |
| U-09 | Certifications list (FSSC, ISO, FSSAI, BIS, halal, kosher, organic) | Quality page / trust strip | Quality | No — claim accuracy | Do not claim without certificate in hand |
| U-10 | MOQ per SKU | Bulk page / quote form | Sales | Yes — with placeholder | "Talk to us" + request-quote default |
| U-11 | Lead-time SLA | Bulk page / FAQ | Sales | Yes — with placeholder | "7–15 days from PO" |
| U-12 | Shipping regions active | Bulk page / footer | Operations | Yes — with placeholder | "Pan-India active; export on request" |
| U-13 | Sustainability claims (water saved, carbon, packaging) | Sustainability page | Sustainability owner | No — greenwashing risk | "Practices in progress — details coming soon" |
| U-14 | Oat sourcing region | Brand story | Sourcing | Yes — with placeholder | "Sourced from contract growers" |
| U-15 | Customer logo permissions | Logos section | Marketing | No — legal risk | Placeholder + DM for written permission |
| U-16 | Testimonials with named, dated quotes | Trust strip | Marketing | Yes — with placeholder | "What our partners say" with no quotes until provided |
| U-17 | Address (registered + factory) | Footer / contact page | Compliance | Yes — with placeholder | "[Address] — verified before launch" |
| U-18 | Operating hours | Contact page | Operations | Yes — with placeholder | "Mon–Sat, 9:30 am – 7:00 pm IST" |
| U-19 | Lead-handling SLA | Sales playbook | Sales DRI | Yes — with placeholder | "≤ 4 business hours via WhatsApp" |
| U-20 | Legal entity name + GSTIN | Footer / T&C | Compliance | Yes — with placeholder | "GSTIN to be added at launch" |
| U-21 | Terms / Privacy / Cookie drafts | Legal pages | Counsel | No — legal exposure | Placeholder drafts, replace before launch |
| U-22 | Domain registrar + DNS owner | DNS + SSL | Operations | No — blocks launch | Single registrar consolidation before launch |
| U-23 | Hosting target (Vercel recommended) | Architecture | Engineering | Yes — recommend default | "Vercel + Neon + Sanity" |
| U-24 | CRM choice at v1 | Sales follow-through | Sales | Yes — can defer | "HubSpot free tier — opt in by week 3" |
| U-25 | Image asset ownership + license | Brand use | Brand owner | No — blocks hero | License verification pre-launch |
| U-26 | Hero video availability | Hero media | Brand owner | Yes — static hero wins | Static hero + future video |
| U-27 | Press mentions available | Trust strip | Marketing | Yes — with placeholder | "As featured in [publications]" only if verified |
| U-28 | EN/IN legal text translations | India compliance | Counsel | Yes — EN only at v1 | English-only with `hreflang` reserved |
| U-29 | Multilingual scope (Hindi, Arabic, EU langs) | Global reach | Sales | Yes — phased | English only at v1 |
| U-30 | Brand voice guide | All copy | Brand owner | Yes — adopt sensible default | "Industrial-warm, foodservice-aware" |
| U-31 | Case studies | Trust surface | Marketing | Yes — at least 1 | "1 case study in month 1 post-launch" |
| U-32 | Pricing strategy (public vs quote-only) | Revenue model | Sales | No — affects CTA + bulk page | Quote-only at v1 |
| U-33 | Spec sheet PDF design | Procurement flow | Marketing | Yes — template + variable | Generate from CMS data |
| U-34 | Cohort-specific copy (D2C vs B2B) | Voice | Brand | Yes — adopt persona split | "B2B = industrial, consumer = warmer" |
| U-35 | Distributor regions / exclusivity | Distributor page | Sales | Yes — with placeholder | "Selected regional partners" |
| U-36 | Future D2C / Shopify integration | Long-term | Product | Yes — out of v1 scope | "D2C coming soon" |
| U-37 | Photography location + day | Hero + product | Marketing | No — production days | Brand photography slots by week 2 |
| U-38 | Free trial kit policy (size, freight, refund) | Sample flow | Sales | Yes — with placeholder | "Free trial kit for HoReCa chains — refundable on PO" |
| U-39 | Testimonial release forms | Legal | Marketing | No — claim accuracy | Signed releases only |
| U-40 | Anti-spam trigger (Turnstile vs hCaptcha) | Forms | Engineering | Yes — pick default | "Cloudflare Turnstile" |

### Inconsistencies / gaps in the research track

- **Citations corrected on 2026-08-20.** All `(pending)` placeholders in the Master Decision Log table in `15_questions_decision_log_requirements.md` have been resolved — each row now cites the actual source file (`01_market_competitors_personas.md` through `14_testing_engineering_workflow.md`) where the decision is first argued with evidence. See `15_questions_decision_log_requirements.md` for the corrected table.
- If the IA / wireframe research produces a sitemap that includes routes not in this matrix (e.g., a careers page, a portal, a customer login), add them and re-prioritize.
- If the content research disagrees with placeholder copy above, defer to the content research and update this file.

---

## 2. Risks Inventory

> 20 risks. Each has a likelihood, impact, mitigation, and owner.

| # | Risk | Likelihood | Impact | Mitigation | Owner |
|---|---|---|---|---|---|
| R-01 | Brand assets not ready at launch | High | High | Design system accepts placeholder tokens; swap on delivery | Brand owner |
| R-02 | Copy not finalised at launch | High | Medium | Launch with approved placeholder copy; QA pass before publish | Content lead |
| R-03 | Domain access latency | Medium | High | Begin domain consolidation in week 1; design emergency fallback (subdomain) | Ops lead |
| R-04 | Compliance scope creep (sustainability claims, certifications, DPDP) | High | High | Legal review on every claim; no claim without certificate | Counsel |
| R-05 | Performance / animation budget overrun | Medium | High | Lighthouse CI gate; per-route JS budget; reduced-motion default | Eng lead |
| R-06 | Dark-mode scope creep (built but not polished) | Medium | Medium | Cut from v1; defer to v1.1 | Product lead |
| R-07 | Analytics / MarTech sprawl (Plausible + GA4 + HubSpot + …) | Medium | Medium | "One tool per job" rule; review before adding | Marketing lead |
| R-08 | Form spam | High | Medium | Turnstile + rate limit + server-side validation | Eng lead |
| R-09 | Lead leakage (form → wrong inbox / no Slack alert) | Medium | High | Multi-channel routing + 60-second test before launch | Sales DRI |
| R-10 | Privacy law exposure (DPDP / GDPR / PDPL) | Medium | High | Counsel review on banner + forms; minimal cookie footprint | Counsel |
| R-11 | Accessibility regression during fast launch | High | High | Lighthouse a11y gate; screen-reader smoke test | A11y owner |
| R-12 | Scope creep into e-commerce | Medium | Medium | Phased plan: v1 = lead-gen only; v1.1 = portal; v2 = checkout | Product lead |
| R-13 | Third-party script performance creep (chat widgets, trackers) | High | Medium | Tag manager policy + per-script CWV budget | Eng lead |
| R-14 | Browser / device matrix unmanageable | Medium | Medium | Test on Chrome, Safari, Firefox, Android Chrome, iOS Safari — last 2 versions | QA lead |
| R-15 | Content drift after launch | High | Medium | Editorial calendar + CMS reminders + owner per content block | Content lead |
| R-16 | Customer logo misuse (permission missing) | Medium | High | Permission checklist + sign-off before publishing | Marketing lead |
| R-17 | Sustainability claims unsubstantiated | Medium | High | "Practices in progress" copy until backed by data | Sustainability owner |
| R-18 | Press kit / brand inconsistency | Low | Medium | Single source of truth in CMS | Brand owner |
| R-19 | WhatsApp number change requires redoing CTAs | Low | Medium | Centralised WhatsApp URL constant across the site | Eng lead |
| R-20 | Translation / i18n deferred → later re-platform | Low | Medium | Wireframes reserve slots; i18n keys from day 1 | Product lead |
| R-21 | Trust strip thin at launch (no logos) | High | Medium | Composite strip: certifications + "trusted by HoReCa partners" — no fake logos | Brand owner |
| R-22 | DB / hosting outage at launch | Low | High | Auto-failover + status page + monitoring | Eng lead |
| R-23 | Sales team uses old forms (e.g., Google Forms) | Medium | Medium | One URL per offer; sunset old forms | Sales DRI |
| R-24 | Hire / scale pressure (more buyers than capacity) | Medium | Medium | CMS inventory + sales playbook | Product lead |
| R-25 | Competitive SEO race (well-funded incumbents) | Medium | Medium | Long-tail topical authority; "Indian oat milk for HoReCa" wedge | Content lead |

---

## 3. Open Assumptions

> These are the things we are currently assuming to be true. The product / business owner should confirm or refute each before launch.

1. **OatMagic is launching as a B2B-first brand, with consumer purchase possible later via a separate portal.** Decision: build only lead-gen at v1.
2. **English-only at v1 is acceptable.** Decision: skip multi-language launches for v1.
3. **The legal entity name will be confirmed before launch.** Decision: placeholder copy until then.
4. **The OatMagic domain is acquirable.** Decision: parallel-track domain search; fall back to a clean alternative if blocked.
5. **WhatsApp is the primary personal-channel CTA.** Decision: phone + email secondary.
6. **The first 5–10 named buyers can be referenced with permission.** Decision: do not show logos without permission.
7. **Quote-only pricing is preferred at v1.** Decision: no public B2B prices.
8. **Pricing ladders exist per format (case / pallet / IBC).** Decision: show ladder if available, else "ask for quote".
9. **Certifications are not yet held but will be listed honestly.** Decision: "in progress" copy rather than aspirational claims.
10. **Sustainability claims are not yet verifiable.** Decision: "in progress" copy rather than greenwashing.
11. **The lowest-friction consent approach is a minimal cookie banner + first-party analytics only.** Decision: ship without third-party scripts.
12. **The team is willing to accept a "static hero + placeholder video runtime" if no video asset is delivered.** Decision: ship with static hero.
13. **Brand photography will be shot by week 4.** Decision: placeholder gradient + 1 product shot otherwise.
14. **The single launch DRI is Suhas.** Decision: all final calls go through Suhas.
15. **WhatsApp Business numbers will be used (not personal).** Decision: deep-link via `wa.me` works for both.

---

## 4. Sequencing & Dependencies

### Dependency backbone

```
OatMagic name + domain  ─┐
                         ├──►  Brand assets + copy ──►  Design system ──►  Build
                                                       │
Legal entity + GSTIN  ──┤                               ├──►  CMS seed ──►  Forms + Lead routing
                         ├──►  Compliance (T&C, Privacy, Cookie) ──►  Legal pages
                         │
Certifications + spec  ──┘
                         │
Customer logos + testimonials  ──►  Trust strip + Case studies
                         │
WhatsApp number + email inbox + lead SLA  ──►  All CTAs + form routing
```

### Single biggest dependency that gates everything else

**Brand identity + copy direction.** Until Suhas (or the brand owner) confirms the visual direction, the positioning sentence, and the three brand descriptors, every downstream asset — homepage, products, trust strip, motion, even colour — is a placeholder. Everything else can be done in parallel.

### Critical path

1. Confirm name + domain (D-1).
2. Confirm visual identity (logo, palette, type) (D-2).
3. Seed CMS with SKUs, certifications, claims, logos (D-3).
4. Build product + bulk + sample + quote (D-4).
5. Wire form → email → WhatsApp + Slack (D-5).
6. SEO + perf + a11y gate (D-6).
7. Launch (D-7).

### Parallelisable work

- IA, sitemap, wireframes (independent of brand assets).
- Compliance drafts (terms, privacy, cookies) — independent of design.
- Animation library + design tokens — independent of brand assets.
- DB schema + lead-routing logic — independent of CMS.
- Photography / asset production — independent of engineering.

### Things that depend on each other *inside* engineering

- Build hero → trust strip (hero must define what "trust" means).
- Build product index → product detail (cards must match detail schema).
- Build form → wire spam protection → wire CRM (no half-formed forms).
- Build design system → build all pages (no half-formed visuals).
- Performance budget → adopt / reject animations (animation cannot override CWV).

### Things that depend on each other *across* teams

- Sales cannot start routing leads until WhatsApp number + email are live.
- Brand cannot launch "logos" without written permission.
- Sustainability cannot claim without data.
- Quality cannot claim without certification.
- Sustainability / Quality / About copy cannot go live until the relevant owner signs off.
- Compliance cannot publish T&C / Privacy / Cookie until counsel reviews.

### What we should NOT do in parallel

- Don't lock the brand identity and rebuild at the same time.
- Don't ship the main CTA without a verified WhatsApp number.
- Don't ship QA without a functional test on the actual form path.
- Don't ship trust strip without proof.
