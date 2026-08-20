import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Quality() {
  return (
    <PlaceholderPage
      eyebrow="Quality &amp; certifications"
      title="One supplier, named audits."
      description="Round 1 placeholder. The /quality page is the single source of truth for certifications, lab tests, QA, and shelf-life data. The actual cert list is pending Suhas — no certs are claimed on this draft (see the placeholder strip in the footer)."
      bullets={[
        "Certifications list (pending Suhas sign-off)",
        "Lab reports per SKU (gated download)",
        "QA process & allergen controls",
        "Shelf-life & recall policy",
      ]}
      primaryCta={{ label: "Talk to QA", href: "/contact" }}
    />
  );
}
