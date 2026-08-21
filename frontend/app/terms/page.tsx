import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCta } from "@/components/layout/sticky-cta";

export default function TermsAndConditions() {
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
            Terms &amp; conditions.
          </h1>
          <p className="mt-4 text-xs text-[var(--color-ink-500)]">
            Last Updated: August 21, 2026
          </p>

          <div className="mt-8 space-y-6 text-sm">
            <p>
              Welcome to the website of <strong>OatMagic</strong> (oatmagic.in). By accessing this website, placing a wholesale order, or submitting a sample request, you agree to comply with and be bound by the following B2B Terms and Conditions of Supply.
            </p>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">1. B2B Supply &amp; Order Placement</h2>
            <p>
              OatMagic operates primarily as a B2B supplier for the HoReCa (Hotel, Restaurant, Café) sector, retail stores, and private label distributors.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Quotations:</strong> All quotes issued by our sales team are valid for 30 calendar days from the date of issue unless specified otherwise in writing.</li>
              <li><strong>Minimum Order Quantity (MOQ):</strong> Our standard dispatch MOQ is <strong>200 L</strong> for regional HoReCa distribution, unless specialized terms have been negotiated.</li>
              <li><strong>Order Confirmation:</strong> An order is deemed accepted only when we issue a written Invoice/Purchase Confirmation and receive payment/credit confirmation.</li>
            </ul>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">2. Logistics &amp; Delivery Terms</h2>
            <p>
              We ship pan-India from our single manufacturing site in Bangalore, Karnataka.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Ambient Stability:</strong> OatMagic is packed in high-quality 1 L glass bottles and utilizes a sterile formulation that maintains stability for up to nine months under ambient conditions. Store in a cool, dry place away from direct sunlight. Once opened, keep refrigerated and consume within 5 days.</li>
              <li><strong>Fulfillment Timelines:</strong> Standard regional dispatches (South India) take 3–5 working days. National dispatches take 5–8 working days. We are not liable for transit delays caused by third-party carrier schedules.</li>
              <li><strong>Breakage &amp; Discrepancies:</strong> Because our packaging is glass-based, the buyer must inspect the shipment upon arrival. Any breakage or case discrepancy must be photographed and reported to <strong>sales@oatmagic.in</strong> within 24 hours of delivery to qualify for credit notes.</li>
            </ul>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">3. Quality Assurance &amp; Product Recalls</h2>
            <p>
              We run a single-site manufacturing line with full batch traceability. Every incoming shipment of raw oats is checked for quality, and every production run is logged.
            </p>
            <p>
              In the highly unlikely event of a quality deviation or safety alert, OatMagic maintains a strict <strong>24-hour recall policy</strong>. We will contact all affected account managers, trace inventory through batch codes, and dispatch replacement pallets within 48 hours at our cost.
            </p>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">4. Payment &amp; Credit Policies</h2>
            <p>
              Unless customized credit terms have been authorized by our finance department, all initial dispatches operate on a <strong>Payment Before Dispatch (PBD)</strong> basis. Tiered volume discounts are settled via credit notes at the end of the quarterly billing cycle.
            </p>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">5. General Liability</h2>
            <p>
              Our total liability in respect of any order or supply contract shall not exceed the total price paid by the buyer for the specific batch of products giving rise to the claim. We are not liable for any indirect, consequential, or business loss (such as café downtime or lost menu revenue).
            </p>
          </div>
        </article>
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
