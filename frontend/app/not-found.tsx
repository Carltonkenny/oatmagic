import Link from "next/link";
import { Coffee, ArrowRight, MessageCircle } from "lucide-react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCta } from "@/components/layout/sticky-cta";
import { Button } from "@/components/ui/button";
import { whatsappUrl, DEFAULT_WHATSAPP_PHONE } from "@/lib/whatsapp";

export default function NotFound() {
  const waLink = whatsappUrl(
    DEFAULT_WHATSAPP_PHONE,
    "Hi OatMagic — I hit a 404 page on the site but I'd like to get in touch."
  );

  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-[640px] px-6 pb-20 pt-36 text-center">
        <div className="flex flex-col items-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-amber-warm)]/30 bg-[var(--color-amber-warm)]/10 text-[var(--color-amber-warm)]">
            <Coffee className="h-6 w-6" strokeWidth={1.5} aria-hidden />
          </span>

          <h1 className="display-h1 mt-6 text-[var(--color-ink-900)]">
            404 — No spilt milk.
          </h1>

          <p className="lead mt-6 text-[var(--color-ink-700)] max-w-[44ch]">
            The page you are looking for has either been moved or does not exist. We take logistics seriously, even when links get lost.
          </p>

          <p className="mt-2 text-sm text-[var(--color-ink-500)] max-w-[38ch]">
            Use the actions below to request a wholesale quote, check our products, or chat with our sales team.
          </p>

          {/* Core B2B Recovery Actions */}
          <div className="mt-10 flex flex-col gap-3 w-full sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link href="/quote">
                Request a quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/products">
                View our products
              </Link>
            </Button>
          </div>

          <div className="mt-4 w-full flex justify-center">
            <Button asChild variant="whatsapp" size="lg" className="w-full sm:w-auto">
              <a href={waLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Message sales on WhatsApp
              </a>
            </Button>
          </div>

          <div className="mt-8">
            <Link href="/" className="link-underline text-xs text-[var(--color-ink-500)]">
              Or back to home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
