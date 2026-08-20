import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCta } from "@/components/layout/sticky-cta";
import { Hero } from "@/components/sections/hero";
import { ProductRange } from "@/components/sections/product-range";
import { Industries } from "@/components/sections/industries";
import { B2bQuote } from "@/components/sections/b2b-quote";
import { FooterCta } from "@/components/sections/footer-cta";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="pb-20 lg:pb-0">
        <Hero />
        <Separator variant="editorial" className="bg-[var(--color-oat-tan)]" />
        <ProductRange />
        <Industries />
        <B2bQuote />
        <FooterCta />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
