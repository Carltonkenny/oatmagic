import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCta } from "@/components/layout/sticky-cta";

export default function PrivacyPolicy() {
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
            Privacy policy.
          </h1>
          <p className="mt-4 text-xs text-[var(--color-ink-500)]">
            Last Updated: August 21, 2026
          </p>

          <div className="mt-8 space-y-6 text-sm">
            <p>
              OatMagic ("we", "our", or "us") operates the website oatmagic.in. We take your privacy seriously. This privacy policy describes how we collect, use, process, and protect your personal information in compliance with the <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong> of India and other applicable data regulations.
            </p>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">1. Information We Collect</h2>
            <p>
              We only collect information that is strictly necessary to process your B2B inquiries, quote requests, and sample deliveries. This includes:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Contact Details:</strong> Your full name, work email address, and active mobile/WhatsApp phone number.</li>
              <li><strong>Business Profile:</strong> Your company name, company type (e.g. café, bakery, hotel), estimated monthly volume, and shipping region.</li>
              <li><strong>Logistics Information:</strong> Delivery address and city for sample shipments.</li>
            </ul>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">2. Purpose of Collection and Processing</h2>
            <p>
              Your data is processed based on your explicit consent provided at the time of submission. We process your data to:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Provide tailored wholesale price quotations.</li>
              <li>Fulfill and dispatch requested product samples.</li>
              <li>Coordinate logistics and shipping confirmations via WhatsApp and email.</li>
              <li>Address customer support inquiries.</li>
            </ul>
            <p>
              We do <strong>not</strong> use your B2B contact details for general marketing newsletters or promotional spam unless you have explicitly opted into our newsletter program.
            </p>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">3. Secure Data Storage & Retention</h2>
            <p>
              All captured leads are safely stored on our secure PostgreSQL database infrastructure with active encryption. We retain your information only as long as necessary to fulfill the B2B transaction cycle, or as required by Indian taxation and corporate record-keeping laws.
            </p>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">4. Your Rights under DPDP Act, 2023</h2>
            <p>
              As a data principal under the DPDP Act 2023, you hold the following rights:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Right to Access:</strong> You can request a summary of your personal data being processed.</li>
              <li><strong>Right to Correction & Erasure:</strong> You can ask us to update incorrect details or completely erase your lead record from our databases.</li>
              <li><strong>Right to Withdraw Consent:</strong> You may withdraw your consent at any time, after which we will cease processing your details.</li>
            </ul>
            <p>
              To exercise any of these rights, please contact our Data Protection Officer at <strong>sales@oatmagic.in</strong>. We will process erasure and correction requests within 15 working days.
            </p>

            <h2 className="text-lg font-semibold text-[var(--color-ink-900)] mt-8">5. Cookies and Analytics</h2>
            <p>
              We use <strong>Plausible Analytics</strong>, which is a privacy-first, cookie-less web analytics platform. Plausible does not set any cookies, does not store persistent identifiers, and does not collect any personally identifiable information. We only use essential technical session indicators to run the step-by-step form wizards.
            </p>
          </div>
        </article>
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
