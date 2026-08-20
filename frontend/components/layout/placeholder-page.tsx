import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCta } from "@/components/layout/sticky-cta";
import { Button } from "@/components/ui/button";
import {
  whatsappUrl,
  DEFAULT_WHATSAPP_PHONE,
} from "@/lib/whatsapp";

/**
 * PlaceholderPage — shared layout for every Round 1 stub route.
 * Per HANDOFF.md §3.2: "Each route is one short Server Component with
 * placeholder headline + 1 paragraph + the WhatsApp stub CTA. No lorem ipsum."
 */
export function PlaceholderPage({
  eyebrow,
  title,
  description,
  bullets = [],
  primaryCta,
}: {
  eyebrow: string;
  title: string;
  description: string;
  bullets?: string[];
  primaryCta?: { label: string; href: string };
}) {
  const waLink = whatsappUrl(
    DEFAULT_WHATSAPP_PHONE,
    `Hi OatMagic team — I'm asking about: ${title}`
  );

  return (
    <>
      <Header />
      <main id="main" className="pb-20 lg:pb-0">
        <section className="border-b border-[var(--color-ink-300)]/60 bg-[var(--color-oat-tan)]">
          <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-10 lg:py-28">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-sm text-[var(--color-ink-700)] underline-offset-4 hover:underline"
            >
              <ArrowLeft aria-hidden className="h-4 w-4" strokeWidth={1.5} />
              Back to home
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="eyebrow">{eyebrow}</span>
            </div>

            <h1 className="display-xl mt-6 max-w-[18ch] text-[var(--color-ink-900)]">
              {title}
            </h1>

            <p className="lead mt-8 max-w-[60ch] text-[var(--color-ink-700)]">
              {description}
            </p>

            {bullets.length > 0 ? (
              <ul
                role="list"
                className="mt-10 grid gap-3 border-l border-[var(--color-ink-300)] pl-6 text-sm text-[var(--color-ink-700)] sm:grid-cols-2"
              >
                {bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span
                      aria-hidden
                      className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-amber-warm)]"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-12 flex flex-col gap-3 sm:flex-row">
              {primaryCta ? (
                <Button asChild size="xl">
                  <Link href={primaryCta.href}>{primaryCta.label}</Link>
                </Button>
              ) : (
                <Button asChild size="xl">
                  <Link href="/quote">Request a quote</Link>
                </Button>
              )}
              <Button asChild variant="whatsapp" size="xl">
                <a href={waLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>


          </div>
        </section>
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
