import { Separator } from "@/components/ui/separator";
import { BouncingText } from "@/components/ui/bouncing-text";
import { ProductRange } from "@/components/sections/product-range";

/**
 * /products — full SKU catalog. Reuses <ProductRange /> for the SKU grid
 * so the homepage and /products stay visually consistent.
 */
export default function ProductsIndex() {
  return (
    <main id="main" className="pb-20 lg:pb-0">
      <section className="mx-auto flex max-w-[1440px] flex-col items-center px-6 pt-28 text-center lg:px-12 lg:pt-32">
        <span className="eyebrow">All products</span>
        <BouncingText
          as="h1"
          text="Everything we ship."
          className="display-h1 mt-4 max-w-[16ch] text-[var(--color-ink-900)]"
          staggerMs={55}
          amplitude={5}
          duration={2.6}
        />
        <p className="mt-6 max-w-[44ch] text-sm text-[var(--color-ink-500)]">
          Four 1&nbsp;L glass SKUs at launch. Private-label and bulk formats on request.
        </p>
      </section>

      {/* Visual divider — no second headline, just a quiet handoff to the cards */}
      <Separator variant="editorial" className="bg-[var(--color-oat-tan)]" />

      <ProductRange />
    </main>
  );
}
