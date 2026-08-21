"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCta } from "@/components/layout/sticky-cta";
import { Button } from "@/components/ui/button";
import { submitQuotePageAction } from "@/lib/actions/lead";
import { quotePageSchema } from "@/lib/schemas/lead";

export default function QuoteRequest() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Form State
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companyType, setCompanyType] = useState("");
  const [productInterest, setProductInterest] = useState("");
  const [monthlyVolume, setMonthlyVolume] = useState("");
  const [region, setRegion] = useState("India");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);

  const nextStep = () => {
    setValidationErrors({});
    setError(null);

    // Step validations
    if (step === 1) {
      if (fullName.trim().length < 2) {
        setValidationErrors({ fullName: "Name must be at least 2 characters." });
        return;
      }
    } else if (step === 2) {
      if (!companyName.trim()) {
        setValidationErrors({ companyName: "Company name is required." });
        return;
      }
      if (!companyType) {
        setValidationErrors({ companyType: "Please select your company type." });
        return;
      }
    } else if (step === 3) {
      if (!productInterest) {
        setValidationErrors({ productInterest: "Please select your product family interest." });
        return;
      }
    } else if (step === 4) {
      if (!monthlyVolume) {
        setValidationErrors({ monthlyVolume: "Please select estimated monthly volume." });
        return;
      }
      if (!region) {
        setValidationErrors({ region: "Please select your shipping region." });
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
      fullName,
      companyName,
      companyType,
      productInterest,
      monthlyVolume,
      region,
      email,
      phone,
      consent,
    };

    // Client schema validation
    const result = quotePageSchema.safeParse(payload);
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

    const res = await submitQuotePageAction(payload);
    setLoading(false);

    if (res.success) {
      router.push("/thank-you/quote");
    } else {
      setError(res.error || "Failed to submit quote request. Please try again.");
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
          <span className="eyebrow">Bulk Pricing</span>
          <h1 className="display-h2 mt-3 text-[var(--color-ink-900)]">
            Request a B2B quote.
          </h1>
          <p className="mt-3 text-sm text-[var(--color-ink-700)]">
            No public pricing — we offer tailored volume contracts. Fill in 5 brief steps to receive your quotation within 1 business day.
          </p>
        </div>

        {/* Progress bar */}
        <div className="mt-8 flex items-center justify-between border-b border-[var(--color-ink-300)] pb-4 text-xs font-semibold text-[var(--color-ink-500)]">
          <span className={step >= 1 ? "text-[var(--color-amber-warm)]" : ""}>1. Name</span>
          <span className="h-px flex-1 bg-[var(--color-ink-300)] mx-2" />
          <span className={step >= 2 ? "text-[var(--color-amber-warm)]" : ""}>2. Company</span>
          <span className="h-px flex-1 bg-[var(--color-ink-300)] mx-2" />
          <span className={step >= 3 ? "text-[var(--color-amber-warm)]" : ""}>3. Product</span>
          <span className="h-px flex-1 bg-[var(--color-ink-300)] mx-2" />
          <span className={step >= 4 ? "text-[var(--color-amber-warm)]" : ""}>4. Volume</span>
          <span className="h-px flex-1 bg-[var(--color-ink-300)] mx-2" />
          <span className={step >= 5 ? "text-[var(--color-amber-warm)]" : ""}>5. Verify</span>
        </div>

        {error && (
          <div className="mt-6 rounded-[var(--radius-sm)] bg-[var(--color-error)]/10 p-4 text-sm text-[var(--color-error)]" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {/* STEP 1: Contact Identity */}
          {step === 1 && (
            <div className="space-y-5">
              <h3 className="text-lg font-medium text-[var(--color-ink-900)]">Who should we address the quote to?</h3>
              
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">Your Full Name *</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Priyanth Kumar"
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                />
                {validationErrors.fullName && (
                  <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.fullName}</span>
                )}
              </label>

              <div className="flex justify-end pt-4">
                <Button type="button" onClick={nextStep}>
                  Next step
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Company Details */}
          {step === 2 && (
            <div className="space-y-5">
              <h3 className="text-lg font-medium text-[var(--color-ink-900)]">About your company</h3>
              
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">Company Name *</span>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Roasters Café Ltd"
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                />
                {validationErrors.companyName && (
                  <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.companyName}</span>
                )}
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">Company Type *</span>
                <select
                  required
                  value={companyType}
                  onChange={(e) => setCompanyType(e.target.value)}
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                >
                  <option value="" disabled>Select option</option>
                  <option value="Café / Coffee Chain">Café / Coffee Chain</option>
                  <option value="Restaurant / QSR">Restaurant / QSR</option>
                  <option value="Bakery / Patisserie">Bakery / Patisserie</option>
                  <option value="Hotel / Hospitality Group">Hotel / Hospitality Group</option>
                  <option value="Foodservice Distributor">Foodservice Distributor</option>
                  <option value="Retailer / Supermarket">Retailer / Supermarket</option>
                  <option value="Private Label Brand">Private Label Brand</option>
                  <option value="Other">Other</option>
                </select>
                {validationErrors.companyType && (
                  <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.companyType}</span>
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

          {/* STEP 3: Product Interest */}
          {step === 3 && (
            <div className="space-y-5">
              <h3 className="text-lg font-medium text-[var(--color-ink-900)]">What products are you interested in?</h3>
              
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">Product Family *</span>
                <select
                  required
                  value={productInterest}
                  onChange={(e) => setProductInterest(e.target.value)}
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                >
                  <option value="" disabled>Select option</option>
                  <option value="Original Unsweetened (ambient glass)">Original Unsweetened (ambient glass)</option>
                  <option value="Flavor Blends (Coffee, Chocolate, Badam)">Flavor Blends (Coffee, Chocolate, Badam)</option>
                  <option value="Mixed Flavour Pallets">Mixed Flavour Pallets</option>
                  <option value="White Label Formulation (custom specifications)">White Label Formulation (custom specifications)</option>
                  <option value="Other Bulk formats (Tetra/BIB/Drums)">Other Bulk formats (Tetra/BIB/Drums)</option>
                </select>
                {validationErrors.productInterest && (
                  <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.productInterest}</span>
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

          {/* STEP 4: Logistics & Volume */}
          {step === 4 && (
            <div className="space-y-5">
              <h3 className="text-lg font-medium text-[var(--color-ink-900)]">Logistics details</h3>
              
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">Estimated Monthly Volume *</span>
                <select
                  required
                  value={monthlyVolume}
                  onChange={(e) => setMonthlyVolume(e.target.value)}
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                >
                  <option value="" disabled>Select option</option>
                  <option value="Up to 200 L / month">Up to 200 L / month</option>
                  <option value="200 – 1,000 L / month">200 – 1,000 L / month</option>
                  <option value="1,000 – 5,000 L / month">1,000 – 5,000 L / month</option>
                  <option value="5,000 – 20,000 L / month">5,000 – 20,000 L / month</option>
                  <option value="20,000+ L / month">20,000+ L / month</option>
                </select>
                {validationErrors.monthlyVolume && (
                  <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.monthlyVolume}</span>
                )}
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink-900)]">Shipping Region *</span>
                <select
                  required
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-ink-300)] bg-[var(--color-oat-tan)] px-3 text-[var(--color-ink-900)] focus:border-[var(--color-amber-warm)] focus:outline-none"
                >
                  <option value="India">India</option>
                  <option value="UAE / GCC">UAE / GCC</option>
                  <option value="UK / EU">UK / EU</option>
                  <option value="SE Asia">SE Asia</option>
                  <option value="Other">Other</option>
                </select>
                {validationErrors.region && (
                  <span className="mt-1 block text-xs text-[var(--color-error)]" role="alert">{validationErrors.region}</span>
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

          {/* STEP 5: Verification & Consent */}
          {step === 5 && (
            <div className="space-y-5">
              <h3 className="text-lg font-medium text-[var(--color-ink-900)]">Contact information</h3>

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
                    By submitting, I agree to OatMagic's{" "}
                    <Link href="/privacy" className="underline hover:text-[var(--color-ink-900)]">
                      privacy policy
                    </Link>
                    . I consent to my work email and phone number being securely stored under DPDPA 2023 regulations to receive bulk quotations.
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
                      Sending...
                    </>
                  ) : (
                    "Send quote request"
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
