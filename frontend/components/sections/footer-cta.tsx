import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * Final CTA — per research/04 §14: "the only coloured section on the page".
 * Uses --color-green-quiet (secondary forest accent, not oat-leaf green).
 */
export function FooterCta() {
  return (
    <section
      aria-labelledby="final-cta"
      className="bg-[var(--color-green-quiet)] text-[var(--color-oat-tan)]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 py-20 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-28">
        <div className="max-w-2xl">
          <span className="eyebrow text-[var(--color-oat-tan)]/70">Still scrolling?</span>
          <h2
            id="final-cta"
            className="section-headline mt-3 text-[var(--color-oat-tan)]"
          >
            Skip the read.
            <br />
            Send a quote request.
          </h2>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row lg:items-center">
          <Button asChild variant="primary" size="xl">
            <Link href="/quote">
              Request a quote
              <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button
            asChild
            size="xl"
            className="border-[var(--color-oat-tan)]/50 bg-transparent text-[var(--color-oat-tan)] hover:bg-[var(--color-oat-tan)]/10"
          >
            <Link href="/sample">Or get a free sample</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
