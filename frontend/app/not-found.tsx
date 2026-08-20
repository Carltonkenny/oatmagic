import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function NotFound() {
  return (
    <PlaceholderPage
      eyebrow="404"
      title="That page is not on the menu."
      description="Round 1 placeholder. The 404 page will recover lost visitors with a primary quote CTA, a WhatsApp short-cut, and a sitemap of the most-trafficked pages."
      primaryCta={{ label: "Request a quote anyway", href: "/quote" }}
    />
  );
}
