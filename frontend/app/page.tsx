import { Hero } from "@/components/sections/hero";
import { ProductRange } from "@/components/sections/product-range";
import { BangerLine } from "@/components/sections/banger-line";
import { BottleMotion } from "@/components/sections/bottle-motion";
import { Industries } from "@/components/sections/industries";
import { B2bQuote } from "@/components/sections/b2b-quote";
import { FooterCta } from "@/components/sections/footer-cta";
import { Separator } from "@/components/ui/separator";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "OatMagic",
  legalName: "OatMagic",
  url: "https://oatmagic.in",
  logo: "https://oatmagic.in/icon",
  description:
    "B2B-first oat milk supplier. Bulk formats, lab-tested specs, one supplier for HoReCa, retail, and private label across India.",
  telephone: "+91-96632-51106",
  email: "sales@oatmagic.in",
  foundingLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-96632-51106",
      contactType: "sales",
      areaServed: ["IN", "AE", "GB", "SG"],
      availableLanguage: ["English", "Hindi"],
    },
  ],
  knowsAbout: [
    "Oat milk",
    "Plant-based beverages",
    "HoReCa supply",
    "Foodservice distribution",
    "Private label manufacturing",
    "Bulk beverage supply",
  ],
};

const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  "@id": "https://oatmagic.in/#localbusiness",
  name: "OatMagic",
  image: "https://oatmagic.in/icon",
  url: "https://oatmagic.in",
  telephone: "+91-96632-51106",
  email: "sales@oatmagic.in",
  description:
    "Single-site Bangalore production line for HoReCa-grade oat milk. B2B-only. Private-label and bulk formats available.",
  priceRange: "$$",
  servesCuisine: ["HoReCa", "Cafés", "Restaurants", "Hotels", "Cloud kitchens", "Bakeries"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "Singapore" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  parentOrganization: {
    "@type": "Organization",
    name: "OatMagic",
  },
};

export default function Home() {
  return (
    <>
      <main id="main" className="pb-20 lg:pb-0">
        <Hero />
        <Separator variant="editorial" className="bg-[var(--color-oat-tan)]" />
        <ProductRange />
        <BangerLine />
        <BottleMotion />
        <Industries />
        <B2bQuote />
        <FooterCta />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessLd) }}
      />
    </>
  );
}
