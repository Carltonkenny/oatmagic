"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, MessageCircle, Phone, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { submitContactAction } from "@/lib/actions/lead";
import { contactEnquirySchema } from "@/lib/schemas/lead";

/**
 * /contact — D2.3.
 * Suhas fills the contact details manually (WhatsApp / phone / email / address).
 * This page has the layout, contact placeholders, and the general enquiry form.
 */
export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const data = {
      fullName: formData.get("fullName") as string,
      companyName: formData.get("companyName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string || undefined,
      subject: formData.get("subject") as string || undefined,
      message: formData.get("message") as string || undefined,
    };

    // Client validation
    const validation = contactEnquirySchema.safeParse(data);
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

    const res = await submitContactAction(data);
    setLoading(false);

    if (res.success) {
      setSubmitted(true);
    } else {
      setError(res.error || "Failed to submit contact enquiry.");
    }
  };

  return (
    <main
      id="main"
      className="mx-auto max-w-[1280px] px-6 pb-20 pt-28 lg:px-12 lg:pt-32"
    >
      <span className="eyebrow">Contact</span>
      <h1 className="display-mega mt-4 max-w-[18ch] text-[var(--color-ink-900)]">
        Talk to a human, fast.
      </h1>
      <p className="lead mt-6 max-w-[60ch] text-[var(--color-ink-700)]">
        HoReCa buyers and distributors usually reach us on WhatsApp for the
        fastest reply. Procurement and finance teams prefer email. Everyone
        else — the form below works.
      </p>

      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1.2fr]">
        {/* Contact block */}
        <div className="space-y-8">
          <ContactRow
            icon={<MessageCircle aria-hidden className="h-4 w-4" strokeWidth={1.5} />}
            label="WhatsApp (primary)"
            value="+91 96632 51106"
            href="https://wa.me/919663251106"
          />
          <ContactRow
            icon={<Phone aria-hidden className="h-4 w-4" strokeWidth={1.5} />}
            label="Phone"
            value="+91 96632 51106"
            href="tel:+919663251106"
          />
          <ContactRow
            icon={<Mail aria-hidden className="h-4 w-4" strokeWidth={1.5} />}
            label="Sales email"
            value="sales@oatmagic.in"
            href="mailto:sales@oatmagic.in"
          />
          <div className="border-t border-[var(--color-ink-300)] pt-6">
            <div className="eyebrow text-[var(--color-ink-500)]">Hours</div>
            <p className="mt-2 text-sm text-[var(--color-ink-700)]">
              Mon – Sat, 9 a.m. – 7 p.m. IST.
            </p>
            <p className="mt-1 text-xs text-[var(--color-ink-500)]">
              Based in Bangalore, Karnataka, India.
            </p>
          </div>
        </div>

        {/* General enquiry form */}
        <div className="edge-light rounded-[var(--radius-lg)] bg-[var(--color-oat-tan)] p-7 lg:p-9">
          <h2 className="text-xl font-medium tracking-tight text-[var(--color-ink-900)]">
            General enquiry
          </h2>
          <p className="mt-1 text-sm text-[var(--color-ink-700)]">
            We read every message. We reply within one business day.
          </p>

          {error && (
            <div className="mt-4 rounded-[var(--radius-sm)] bg-[var(--color-error)]/10 p-3 text-sm text-[var(--color-error)]" role="alert">
              {error}
            </div>
          )}

          {submitted ? (
            <div className="mt-6 flex flex-col items-start gap-4 py-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-success)]/30 bg-[var(--color-success)]/10 text-[var(--color-success)]">
                <Mail className="h-6 w-6" strokeWidth={1.5} aria-hidden />
              </span>
              <h3 className="text-2xl font-medium tracking-tight text-[var(--color-ink-900)]">
                Message sent.
              </h3>
              <p className="text-[var(--color-ink-700)]">
                Thank you for your enquiry. We will get back to you within one business day.
              </p>
            </div>
          ) : (
            <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" required error={fieldErrors.fullName}>
                  <input
                    name="fullName"
                    required
                    placeholder="Priya Sharma"
                    className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] placeholder:text-[var(--color-ink-500)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                  />
                </Field>
                <Field label="Company" required error={fieldErrors.companyName}>
                  <input
                    name="companyName"
                    required
                    placeholder="Café name or company"
                    className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] placeholder:text-[var(--color-ink-500)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                  />
                </Field>
              </div>

              <Field label="Work email" required error={fieldErrors.email}>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] placeholder:text-[var(--color-ink-500)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                />
              </Field>

              <Field label="Phone (optional)" error={fieldErrors.phone}>
                <input
                  name="phone"
                  type="tel"
                  placeholder="+91 ..."
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] placeholder:text-[var(--color-ink-500)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                />
              </Field>

              <Field label="What is this about?" error={fieldErrors.subject}>
                <select
                  name="subject"
                  defaultValue=""
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                >
                  <option value="" disabled>
                    Select one
                  </option>
                  <option>Quote request</option>
                  <option>Sample request</option>
                  <option>Distributor enquiry</option>
                  <option>Press / media</option>
                  <option>Other</option>
                </select>
              </Field>

              <Field label="Message (optional)" error={fieldErrors.message}>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us a little about what you need."
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 py-2 text-[var(--color-ink-900)] placeholder:text-[var(--color-ink-500)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                />
              </Field>

              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send enquiry"
                )}
              </Button>

              <p className="text-xs leading-relaxed text-[var(--color-ink-500)]">
                By submitting you agree to our{" "}
                <Link href="/privacy" className="underline underline-offset-2">
                  privacy policy
                </Link>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] text-[var(--color-ink-900)]">
        {icon}
      </span>
      <div>
        <div className="eyebrow text-[var(--color-ink-500)]">{label}</div>
        <a
          href={href}
          className="link-underline mt-1 inline-block text-base font-medium text-[var(--color-ink-900)]"
        >
          {value}
        </a>
      </div>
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

