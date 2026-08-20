import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * /products/[sku] — single-flavor detail page.
 * D2.3: simple, brief. Per-flavor copy Suhas can flesh out.
 */
const FLAVORS: Record<string, { name: string; format: string; blurb: string }> = {
  "original-unsweetened": {
    name: "Original (unsweetened)",
    format: "1 L glass · unsweetened",
    blurb:
      "Pure unsweetened oat milk. The cleanest base for baristas, purists, and HoReCa menus.",
  },
  badam: {
    name: "Badam",
    format: "1 L glass · lightly sweetened",
    blurb:
      "Almond-forward oat milk with a creamy body. Built for cafés, premium retail, and gifting SKUs.",
  },
  chocolate: {
    name: "Chocolate",
    format: "1 L glass · cocoa blend",
    blurb:
      "Real cocoa with oat-milk smoothness. A retail hero and a HoReCa dessert-pairing SKU.",
  },
  vanilla: {
    name: "Vanilla",
    format: "1 L glass · natural vanilla",
    blurb:
      "Lightly sweetened with real vanilla. Designed for retail shelves and white-label programs.",
  },
};

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ sku: string }>;
}) {
  const { sku } = await params;
  const flavor = FLAVORS[sku] ?? {
    name: sku
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()),
    format: "1 L glass",
    blurb: "Premium oat milk crafted for performance and exceptional taste.",
  };

  return (
    <main
      id="main"
      className="mx-auto max-w-[1280px] px-6 pb-20 pt-28 lg:px-12 lg:pt-32"
    >
      <Link
        href="/products"
        className="link-underline inline-flex items-center gap-1 text-sm text-[var(--color-ink-700)]"
      >
        <ArrowLeft aria-hidden className="h-4 w-4" strokeWidth={1.5} />
        All SKUs
      </Link>

      <div className="mt-10 grid gap-10 md:grid-cols-[1.1fr_1fr]">
        <div className="aspect-[4/5] rounded-[var(--radius-md)] border border-[var(--color-ink-300)] bg-gradient-to-br from-[var(--color-oat-tan)] to-[var(--color-ink-100)] flex items-center justify-center text-[var(--color-ink-500)] text-sm font-medium">Product Image</div>

        <div className="flex flex-col justify-center">
          <span className="eyebrow">Product Details</span>
          <h1 className="display-mega mt-3 text-[var(--color-ink-900)]">
            {flavor.name}
          </h1>
          <p className="lead mt-6 max-w-[44ch] text-[var(--color-ink-700)]">
            {flavor.blurb}
          </p>
          <p className="mt-4 text-sm text-[var(--color-ink-500)]">
            {flavor.format}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/quote">Request a quote</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/contact">Talk to us</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
