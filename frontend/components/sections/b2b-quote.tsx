"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { whatsappUrl, DEFAULT_WHATSAPP_PHONE } from "@/lib/whatsapp";
import { submitQuoteAction } from "@/lib/actions/lead";
import { homepageQuoteSchema } from "@/lib/schemas/lead";

/**
 * B2B / Bulk Proposition — INVERTED deep-ink section.
 * Per upgrade item #4: one dark moment gives the rest of the cream surface
 * its premium feel. Same content, inverted surface (deep #0F1A14 bg,
 * cream text). All form controls restyled for dark surface.
 */
export function B2bQuote() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      aria-labelledby="quote-headline"
      className="border-b border-[var(--color-ink-900)] bg-[var(--color-oat-deep)] text-[var(--color-oat-tan)]"
    >
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 py-28 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-40">
        {/* Left — proposition */}
        <div className="flex flex-col justify-center">
          <span className="eyebrow text-[var(--color-amber-warm)]/90">
            Bulk &amp; B2B
          </span>
          <h2
            id="quote-headline"
            className="section-headline mt-5 text-[var(--color-oat-tan)]"
          >
            Get a quote in
            <br />
            <span className="serif-italic">one business day</span>.
          </h2>
          <p className="lead mt-8 max-w-[44ch] text-[var(--color-oat-tan)]/75">
            Four fields. No back-and-forth. Our sales team replies with
            pricing, MOQ confirmation, and a sample-shipment date within{" "}
            <strong className="font-semibold text-[var(--color-oat-tan)]">
              1 business day
            </strong>
            .
          </p>

          <ul role="list" className="mt-10 space-y-3 text-sm text-[var(--color-oat-tan)]/80">
            {[
              "Volume-tiered pricing, transparent by account",
              "Sample shipment within 7 days of qualified enquiry",
              "No public pricing — protects your margin and ours",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  aria-hidden
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-amber-warm)]"
                  strokeWidth={2}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center gap-3 text-sm">
            <MessageCircle
              aria-hidden
              className="h-4 w-4 text-[var(--color-amber-warm)]"
              strokeWidth={1.5}
            />
            <span className="text-[var(--color-oat-tan)]/80">
              In a hurry?{" "}
              <a
                href={whatsappUrl(
                  DEFAULT_WHATSAPP_PHONE,
                  "Hi OatMagic — I need a quote urgently. Can we talk now?"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--color-oat-tan)] underline-offset-4 hover:underline"
              >
                Message our sales team on WhatsApp →
              </a>
            </span>
          </div>
        </div>

        {/* Right — inline card on dark surface */}
        <div className="edge-light rounded-[var(--radius-lg)] bg-[var(--color-oat-tan)] p-6 text-[var(--color-ink-900)] lg:p-8">
          {submitted ? <SuccessPanel /> : <QuoteForm onSubmit={() => setSubmitted(true)} />}
        </div>
      </div>
    </section>
  );
}

function QuoteForm({ onSubmit }: { onSubmit: () => void }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setFieldErrors({});

    if (!consent) {
      setFieldErrors({ consent: "You must agree to the privacy policy." });
      setLoading(false);
      return;
    }

    const formData = new FormData(e.currentTarget);
    const data = {
      companyType: formData.get("companyType") as string,
      monthlyVolume: formData.get("monthlyVolume") as string,
      region: formData.get("region") as string,
      email: formData.get("email") as string,
      consent,
    };

    // Client-side Zod Validation
    const validation = homepageQuoteSchema.safeParse(data);
    if (!validation.success) {
      const formattedErrors: Record<string, string> = {};
      validation.error.issues.forEach((err) => {
        if (err.path[0]) {
          formattedErrors[err.path[0] as string] = err.message;
        }
      });
      setFieldErrors(formattedErrors);
      setLoading(false);
      return;
    }

    const res = await submitQuoteAction(data);
    setLoading(false);

    if (res.success) {
      onSubmit();
    } else {
      setError(res.error || "Failed to submit quote request.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      aria-label="Quote request form"
    >
      <div>
        <h3 className="text-lg font-medium tracking-tight text-[var(--color-ink-900)]">
          Request a quote
        </h3>
        <p className="mt-1 text-sm text-[var(--color-ink-700)]">
          We&apos;ll reply within one business day.
        </p>
      </div>

      {error && (
        <div className="rounded-[var(--radius-sm)] bg-[var(--color-error)]/10 p-3 text-sm text-[var(--color-error)]" role="alert">
          {error}
        </div>
      )}

      <Field label="Company type" required error={fieldErrors.companyType}>
        <select
          name="companyType"
          required
          defaultValue=""
          className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
        >
          <option value="" disabled>
            Select type
          </option>
          <option>Café / coffee chain</option>
          <option>Restaurant / QSR</option>
          <option>Bakery / patisserie</option>
          <option>Hotel / hospitality</option>
          <option>Distributor</option>
          <option>Retailer / private label</option>
          <option>Co-manufacturer</option>
          <option>Other</option>
        </select>
      </Field>

      <Field label="Estimated monthly volume" required error={fieldErrors.monthlyVolume}>
        <select
          name="monthlyVolume"
          required
          defaultValue=""
          className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
        >
          <option value="" disabled>
            Select volume
          </option>
          <option>Up to 200 L / month</option>
          <option>200 – 1,000 L / month</option>
          <option>1,000 – 5,000 L / month</option>
          <option>5,000 – 20,000 L / month</option>
          <option>20,000+ L / month</option>
        </select>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Region" required error={fieldErrors.region}>
          <select
            name="region"
            required
            defaultValue="India"
            className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
          >
            <option>India</option>
            <option>UAE / GCC</option>
            <option>UK / EU</option>
            <option>SE Asia</option>
            <option>Other</option>
          </select>
        </Field>

        <Field label="Work email" required error={fieldErrors.email}>
          <input
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] placeholder:text-[var(--color-ink-500)] focus:border-[var(--color-amber-warm)] focus:outline-none"
          />
        </Field>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={loading || !consent}>
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send quote request
            <ArrowRight aria-hidden />
          </>
        )}
      </Button>

      <label className="flex items-start gap-3 cursor-pointer pt-2">
        <input
          type="checkbox"
          name="consent"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 rounded-[var(--radius-xs)] border-[var(--color-ink-300)] text-[var(--color-amber-warm)] focus:ring-[var(--color-amber-warm)]"
          aria-describedby="consent-text"
        />
        <span id="consent-text" className="text-xs leading-relaxed text-[var(--color-ink-700)]">
          I agree to OatMagic&apos;s{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-[var(--color-ink-900)]">
            privacy policy
          </Link>
          . I consent to my work email being securely stored under India&apos;s DPDP Act, 2023 to receive a bulk quotation reply.
        </span>
      </label>
      {fieldErrors.consent && (
        <p className="text-xs text-[var(--color-error)]" role="alert">{fieldErrors.consent}</p>
      )}
    </form>
  );
}

function SuccessPanel() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-start gap-4 py-8"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-success)]/30 bg-[var(--color-success)]/10 text-[var(--color-success)]">
        <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} aria-hidden />
      </span>
      <h3 className="text-2xl font-medium tracking-tight text-[var(--color-ink-900)]">
        We&apos;ve got it.
      </h3>
      <p className="text-[var(--color-ink-700)]">
        An OatMagic account manager will reply within{" "}
        <strong className="font-semibold text-[var(--color-ink-900)]">
          1 business day
        </strong>{" "}
        with pricing, MOQ confirmation, and a sample-shipment date.
      </p>
      <p className="text-sm text-[var(--color-ink-500)]">
        Want to talk now?{" "}
        <a
          href={whatsappUrl(
            DEFAULT_WHATSAPP_PHONE,
            "Hi OatMagic — I just submitted a quote request."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--color-ink-900)] underline-offset-4 hover:underline"
        >
          Ping us on WhatsApp →
        </a>
      </p>
    </div>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">
        {label}
        {required ? (
          <span className="ml-0.5 text-[var(--color-amber-warm)]" aria-hidden>
            *
          </span>
        ) : null}
      </span>
      {children}
      {error && (
        <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}
