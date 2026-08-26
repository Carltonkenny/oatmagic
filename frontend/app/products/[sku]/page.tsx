import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProductVideo } from "@/components/ui/product-video";

/**
 * /products/[sku] — single-flavor detail page.
 * D2.3: simple, brief. Per-flavor copy Suhas can flesh out.
 */
const FLAVORS: Record<string, { name: string; format: string; blurb: string; photo: string }> = {
  "original-unsweetened": {
    name: "Original (unsweetened)",
    format: "1 L glass · unsweetened",
    blurb:
      "Pure unsweetened oat milk. The cleanest base for baristas, purists, and HoReCa menus.",
    photo: "/images/products/original-unsweetened-1.webp",
  },
  badam: {
    name: "Badam",
    format: "1 L glass · lightly sweetened",
    blurb:
      "Almond-forward oat milk with a creamy body. Built for cafés, premium retail, and gifting lines.",
    photo: "/images/products/badam-1.webp",
  },
  chocolate: {
    name: "Chocolate",
    format: "1 L glass · cocoa blend",
    blurb:
      "Real cocoa with oat-milk smoothness. A retail hero and a HoReCa dessert-pairing format.",
    photo: "/images/products/chocolate-1.webp",
  },
  coffee: {
    name: "Coffee",
    format: "1 L glass · premium coffee blend",
    blurb:
      "Smooth oat milk infused with single-origin coffee. Robust, creamy, and ready to pour.",
    photo: "/images/products/coffee-1.webp",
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
    photo: "/images/products/original-unsweetened-1.webp",
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: flavor.name,
    description: flavor.blurb,
    image: `https://oatmagic.in${flavor.photo}`,
    brand: { "@type": "Brand", name: "OatMagic" },
    manufacturer: { "@type": "Organization", name: "OatMagic" },
    sku: sku.toUpperCase(),
    category: "Beverages > Plant-based milk",
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "INR",
        valueAddedTaxIncluded: false,
        description: "Quote-only B2B pricing — request via sales.",
      },
      seller: { "@type": "Organization", name: "OatMagic" },
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://oatmagic.in/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: "https://oatmagic.in/products",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: flavor.name,
        item: `https://oatmagic.in/products/${sku}`,
      },
    ],
  };

  return (
    <main
      id="main"
      className="mx-auto max-w-[1440px] px-6 pb-20 pt-28 lg:px-12 lg:pt-32"
    >
      <Link
        href="/products"
        className="link-underline inline-flex items-center gap-1 text-sm text-[var(--color-ink-700)]"
      >
        <ArrowLeft aria-hidden className="h-4 w-4" strokeWidth={1.5} />
        All products
      </Link>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Double Media Column: Image + Video side-by-side */}
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
          {/* Packshot Image Wrapper */}
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] transition-all duration-500 hover:shadow-lg hover:border-[var(--color-ink-500)]">
            <Image
              src={flavor.photo}
              alt={`${flavor.name} product bottle`}
              fill
              className="object-cover transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-105"
              sizes="(min-width: 1024px) 33vw, 50vw"
              priority
            />
          </div>

          {/* Cinematic Video Loop Wrapper */}
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] transition-all duration-500 hover:shadow-lg hover:border-[var(--color-ink-500)]">
            <ProductVideo sku={sku} poster={flavor.photo} />
          </div>
        </div>

        {/* Details Column */}
        <div className="flex flex-col justify-center lg:col-span-5">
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </main>
  );
}
