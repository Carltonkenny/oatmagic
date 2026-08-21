"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCta } from "@/components/layout/sticky-cta";
import { Button } from "@/components/ui/button";
import { submitSampleRequestAction } from "@/lib/actions/lead";
import { sampleRequestSchema } from "@/lib/schemas/lead";

const SKUS = [
  { id: "original-unsweetened", name: "Original (unsweetened)", format: "1 L glass" },
  { id: "coffee", name: "Coffee Blend", format: "1 L glass" },
  { id: "chocolate", name: "Chocolate", format: "1 L glass" },
  { id: "badam", name: "Badam", format: "1 L glass" },
];

export default function SampleRequest() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Form State
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [companyName, setCompanyName] = useState("");
  const [useCase, setUseCase] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);

  // Handlers
  const toggleProduct = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const nextStep = () => {
    // Clear errors
    setValidationErrors({});
    setError(null);

    // Validate current step fields
    if (step === 1) {
      if (selectedProducts.length === 0) {
        setValidationErrors({ products: "Please select at least one SKU to sample." });
        return;
      }
    } else if (step === 2) {
      if (!companyName.trim()) {
        setValidationErrors({ companyName: "Company name is required." });
        return;
      }
      if (!useCase) {
        setValidationErrors({ useCase: "Please select your primary use case." });
        return;
      }
    } else if (step === 3) {
      if (!city.trim()) {
        setValidationErrors({ city: "City is required." });
        return;
      }
      if (address.trim().length < 5) {
        setValidationErrors({ address: "Address must be at least 5 characters." });
        return;
      }
    }
    setStep((s) => s + 1);
  };

  const prevStep = () => {
    setValidationErrors({});
    setError(null);
    setStep((s) => s - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setValidationErrors({});

    const payload = {
      products: selectedProducts,
      companyName,
      useCase,
      city,
      address,
      fullName,
      email,
      phone,
      consent,
    };

    // Client-side schema validation
    const result = sampleRequestSchema.safeParse(payload);
    if (!result.success) {
      const formattedErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          formattedErrors[issue.path[0] as string] = issue.message;
        }
      });
      setValidationErrors(formattedErrors);
      setLoading(false);
      return;
    }

    const res = await submitSampleRequestAction(payload);
    setLoading(false);

    if (res.success) {
      router.push("/thank-you/sample");
    } else {
      setError(res.error || "Something went wrong. Please check your inputs and try again.");
    }
  };

  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-[640px] px-6 pb-20 pt-28 lg:pt-32">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-[var(--color-ink-700)] hover:text-[var(--color-ink-900)] transition-colors"
        >
          <ArrowLeft aria-hidden className="h-4 w-4" strokeWidth={1.5} />
          Back to home
        </Link>

        <div className="mt-8">
          <span className="eyebrow">Sample Request</span>
          <h1 className="display-h2 mt-3 text-[var(--color-ink-900)]">
            Taste before you commit.
          </h1>
          <p className="mt-3 text-sm text-[var(--color-ink-700)]">
            Free sample packs (max 3 items) for qualified Indian HoReCa leads. Shipped within 5 working days.
          </p>
        </div>

        {/* Step Progress Tracker */}
        <div className="mt-8 flex items-center justify-between border-b border-[var(--color-ink-300)] pb-4 text-xs font-semibold text-[var(--color-ink-500)]">
          <span className={step >= 1 ? "text-[var(--color-amber-warm)]" : ""}>1. SKUs</span>
          <span className="h-px flex-1 bg-[var(--color-ink-300)] mx-3" />
          <span className={step >= 2 ? "text-[var(--color-amber-warm)]" : ""}>2. Profile</span>
          <span className="h-px flex-1 bg-[var(--color-ink-300)] mx-3" />
          <span className={step >= 3 ? "text-[var(--color-amber-warm)]" : ""}>3. Shipping</span>
          <span className="h-px flex-1 bg-[var(--color-ink-300)] mx-3" />
          <span className={step >= 4 ? "text-[var(--color-amber-warm)]" : ""}>4. Contact</span>
        </div>

        {error && (
          <div className="mt-6 rounded-[var(--radius-sm)] bg-[var(--color-error)]/10 p-4 text-sm text-[var(--color-error)]" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {/* STEP 1: SKU Selection */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-[var(--color-ink-900)]">Select up to 3 SKUs to sample</h3>
              {validationErrors.products && (
                <p className="text-xs text-[var(--color-error)]" role="alert">{validationErrors.products}</p>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                {SKUS.map((sku) => {
                  const isSelected = selectedProducts.includes(sku.id);
                  const disabled = !isSelected && selectedProducts.length >= 3;
                  return (
                    <button
                      key={sku.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => toggleProduct(sku.id)}
                      className={`flex flex-col items-start rounded-[var(--radius-md)] border p-4 text-left transition-all ${
                        isSelected
                          ? "border-[var(--color-amber-warm)] bg-[var(--color-ink-100)]/30 ring-1 ring-[var(--color-amber-warm)]"
                          : disabled
                          ? "opacity-50 border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] cursor-not-allowed"
                          : "border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] hover:border-[var(--color-ink-700)]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-semibold text-sm text-[var(--color-ink-900)]">{sku.name}</span>
                        {isSelected && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-amber-warm)] text-[var(--color-oat-tan)]"><Check className="h-3 w-3" strokeWidth={3} /></span>}
                      </div>
                      <span className="mt-1 text-xs text-[var(--color-ink-500)]">{sku.format}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex justify-end pt-4">
                <Button type="button" size="lg" onClick={nextStep}>
                  Next step
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Use case / Profile */}
          {step === 2 && (
            <div className="space-y-5">
              <h3 className="text-lg font-medium text-[var(--color-ink-900)]">Tell us about your business</h3>
              
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">Company / Café Name *</span>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Blue Tokai, Indigo Bakery"
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                />
                {validationErrors.companyName && (
                  <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.companyName}</span>
                )}
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">Primary Use Case *</span>
                <select
                  required
                  value={useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                >
                  <option value="" disabled>Select option</option>
                  <option value="Specialty Café / Roastery">Specialty Café / Roastery</option>
                  <option value="Restaurant / Foodservice">Restaurant / Foodservice</option>
                  <option value="Hotel / Resort / banquet">Hotel / Resort / banquet</option>
                  <option value="Bakery / Patisserie">Bakery / Patisserie</option>
                  <option value="Cloud Kitchen / QSR">Cloud Kitchen / QSR</option>
                  <option value="Other / Private Office">Other / Private Office</option>
                </select>
                {validationErrors.useCase && (
                  <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.useCase}</span>
                )}
              </label>

              <div className="flex justify-between pt-4">
                <Button type="button" variant="secondary" onClick={prevStep}>
                  Back
                </Button>
                <Button type="button" onClick={nextStep}>
                  Next step
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: Shipping Details */}
          {step === 3 && (
            <div className="space-y-5">
              <h3 className="text-lg font-medium text-[var(--color-ink-900)]">Where should we send the samples?</h3>
              
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">City *</span>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Bangalore, Mumbai"
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                />
                {validationErrors.city && (
                  <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.city}</span>
                )}
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">Full Shipping Address *</span>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Shop/Floor, Building Name, Street details, Pincode"
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 py-2 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                />
                {validationErrors.address && (
                  <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.address}</span>
                )}
              </label>

              <div className="flex justify-between pt-4">
                <Button type="button" variant="secondary" onClick={prevStep}>
                  Back
                </Button>
                <Button type="button" onClick={nextStep}>
                  Next step
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 4: Contact & Consent */}
          {step === 4 && (
            <div className="space-y-5">
              <h3 className="text-lg font-medium text-[var(--color-ink-900)]">How do we contact you?</h3>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">Full Name *</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Priya Sharma"
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                />
                {validationErrors.fullName && (
                  <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.fullName}</span>
                )}
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">Work Email *</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                  />
                  {validationErrors.email && (
                    <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.email}</span>
                  )}
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">Phone Number *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                  />
                  {validationErrors.phone && (
                    <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.phone}</span>
                  )}
                </label>
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1.5 rounded-[var(--radius-xs)] border-[var(--color-ink-300)] text-[var(--color-amber-warm)] focus:ring-[var(--color-amber-warm)]"
                  />
                  <span className="text-xs text-[var(--color-ink-700)] leading-relaxed">
                    By requesting samples, I agree to OatMagic's{" "}
                    <Link href="/privacy" className="underline hover:text-[var(--color-ink-900)]">
                      privacy policy
                    </Link>
                    . I consent to my business contact information being saved in your lead table under DPDPA guidelines to handle sample dispatch and verification.
                  </span>
                </label>
                {validationErrors.consent && (
                  <p className="mt-1 text-xs text-[var(--color-error)]" role="alert">{validationErrors.consent}</p>
                )}
              </div>

              <div className="flex justify-between pt-4">
                <Button type="button" variant="secondary" onClick={prevStep} disabled={loading}>
                  Back
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit sample request"
                  )}
                </Button>
              </div>
            </div>
          )}
        </form>
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
