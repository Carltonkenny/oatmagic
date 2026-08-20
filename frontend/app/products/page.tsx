import { ProductRange } from "@/components/sections/product-range";

/**
 * /products — brief catalog of the 4 hero SKUs.
 * Reuses the same ProductRange component as the landing page so the two
 * stay in sync. Single primary CTA at the bottom.
 */
export default function ProductsIndex() {
  return (
    <main id="main" className="pb-20 lg:pb-0">
      <ProductRange />
    </main>
  );
}
