import Link from "next/link";
import { CheckCircle2, MessageCircle, FileText, Mail, ArrowLeft } from "lucide-react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCta } from "@/components/layout/sticky-cta";
import { Button } from "@/components/ui/button";
import { whatsappUrl, DEFAULT_WHATSAPP_PHONE } from "@/lib/whatsapp";

const FORM_NAMES = ["quote", "sample", "contact"] as const;

export default async function ThankYou({
  params,
}: {
  params: Promise<{ form: string }>;
}) {
  const { form } = await params;
  const validForm = (FORM_NAMES as readonly string[]).includes(form);
  const currentForm = validForm ? form : "enquiry";

  const waLink = whatsappUrl(
    DEFAULT_WHATSAPP_PHONE,
    `Hi OatMagic team — I just submitted a ${currentForm} request and would like to speed it up.`
  );

  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-[640px] px-6 pb-20 pt-28 lg:pt-32">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-success)]/30 bg-[var(--color-success)]/10 text-[var(--color-success)] animate-bounce">
            <CheckCircle2 className="h-8 w-8" strokeWidth={1.5} aria-hidden />
          </span>

          <h1 className="display-h2 mt-6 text-[var(--color-ink-900)]">
            We&apos;ve got it.
          </h1>

          {/* Form specific details */}
          {currentForm === "quote" && (
            <div className="mt-6 space-y-6">
              <p className="lead text-[var(--color-ink-700)] max-w-[48ch]">
                Your bulk pricing quote request is registered. A territory manager will contact you on WhatsApp with pricing, case dimensions, and MOQ confirmation.
              </p>
              <div className="rounded-[var(--radius-md)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] p-6 text-left space-y-4">
                <h3 className="font-semibold text-sm text-[var(--color-ink-900)] uppercase tracking-wider">What happens next</h3>
                <ul className="space-y-3 text-xs text-[var(--color-ink-700)]">
                  <li className="flex gap-2">
                    <span className="font-semibold text-[var(--color-amber-warm)]">1.</span>
                    <span><strong>SLA Check:</strong> We review cafe profile and volume within 4 business hours.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-semibold text-[var(--color-amber-warm)]">2.</span>
                    <span><strong>Quote Issuance:</strong> Tailored contract pricing is generated.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-semibold text-[var(--color-amber-warm)]">3.</span>
                    <span><strong>WhatsApp Contact:</strong> We send the PDF quote directly to your registered phone.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {currentForm === "sample" && (
            <div className="mt-6 space-y-6">
              <p className="lead text-[var(--color-ink-700)] max-w-[48ch]">
                Your sample request is submitted. Our dispatch team is preparing your package (max 3 sample bottles).
              </p>
              <div className="rounded-[var(--radius-md)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] p-6 text-left space-y-4">
                <h3 className="font-semibold text-sm text-[var(--color-ink-900)] uppercase tracking-wider">Sample dispatch tracker</h3>
                <ul className="space-y-3 text-xs text-[var(--color-ink-700)]">
                  <li className="flex gap-2">
                    <span className="font-semibold text-[var(--color-amber-warm)]">1.</span>
                    <span><strong>Qualification:</strong> Sales checks if delivery address is within serviceable cold-chain limits.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-semibold text-[var(--color-amber-warm)]">2.</span>
                    <span><strong>SLA Timeline:</strong> Samples ship within 5 business days.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-semibold text-[var(--color-amber-warm)]">3.</span>
                    <span><strong>Tracking link:</strong> Dispatched items receive tracking details on WhatsApp.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {currentForm === "contact" && (
            <div className="mt-6 space-y-6">
              <p className="lead text-[var(--color-ink-700)] max-w-[48ch]">
                Your general message has been received. Our support desk reads every submission.
              </p>
              <div className="rounded-[var(--radius-md)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] p-6 text-left space-y-4">
                <h3 className="font-semibold text-sm text-[var(--color-ink-900)] uppercase tracking-wider">Support SLA</h3>
                <ul className="space-y-3 text-xs text-[var(--color-ink-700)]">
                  <li className="flex gap-2">
                    <span className="font-semibold text-[var(--color-amber-warm)]">SLA:</span>
                    <span>We reply to all general contacts within 1 business day.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-semibold text-[var(--color-amber-warm)]">Inbox:</span>
                    <span>Check your inbox for a verification receipt from sales@oatmagic.in.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="mt-12 flex flex-col gap-3 w-full sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                Back to homepage
              </Link>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <a href={waLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Speed up on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
