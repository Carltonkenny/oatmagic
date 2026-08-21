import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCta } from "@/components/layout/sticky-cta";

export default function CookiePolicy() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-[800px] px-6 pb-20 pt-28 lg:pt-32">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-[var(--color-ink-700)] hover:text-[var(--color-ink-900)] transition-colors"
        >
          <ArrowLeft aria-hidden className="h-4 w-4" strokeWidth={1.5} />
          Back to home
        </Link>

        <article className="mt-8 prose prose-neutral max-w-none text-[var(--color-ink-700)] leading-relaxed">
          <span className="eyebrow">Legal</span>
          <h1 className="display-h2 mt-3 text-[var(--color-ink-900)] font-semibold">
            Cookie policy.
          </h1>
          <p className="mt-4 text-xs text-[var(--color-ink-500)]">
            Last Updated: August 21, 2026
          </p>

          <div className="mt-8 space-y-6 text-sm">
            <p>
              OatMagic ("we", "our", or "us") believes in privacy by design. This policy explains how we use cookies and similar technologies on oatmagic.in.
            </p>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">1. What is a Cookie?</h2>
            <p>
              A cookie is a small text file stored on your browser or device when you visit a website. It helps the site remember information about your visit, such as form inputs or navigation steps.
            </p>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">2. Cookie-less Analytics (Plausible)</h2>
            <p>
              To respect visitor privacy and maximize site performance, OatMagic uses <strong>Plausible Analytics</strong> for tracking visitor behavior.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Plausible is cookie-less by design. It does not set any cookies on your browser.</li>
              <li>It does not store any persistent identifiers.</li>
              <li>All web traffic data is aggregated, meaning it is impossible to trace individual sessions or users. We only see high-level statistics like total visits and popular pages.</li>
            </ul>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">3. What Cookies do we use?</h2>
            <p>
              We only use <strong>strictly necessary technical session markers</strong> to run the multi-step forms on `/sample` and `/quote`.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>These markers are temporary and deleted as soon as you close your browser or submit the form.</li>
              <li>They do not track you across other websites.</li>
              <li>They do not build an advertising profile.</li>
            </ul>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">4. Managing Cookies</h2>
            <p>
              Since we do not use third-party marketing cookies (such as Meta pixel, GA4, or hotjar), you do not need to manage complex opt-out banners. You can disable all cookies via your browser's settings; however, doing so might make it difficult to complete the multi-step sample or quote forms.
            </p>
          </div>
        </article>
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
