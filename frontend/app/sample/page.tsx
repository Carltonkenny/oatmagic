import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Sample() {
  return (
    <PlaceholderPage
      eyebrow="Sample request"
      title="Taste before you commit."
      description="Round 1 placeholder. The sample-request flow is a 4-step funnel: SKU selection (max 3) → use context → delivery → contact + consent. Sample size cap: 250 ml per SKU for ambient, 1 L for drum/BIB. Free for qualified leads; paid + tracked for unknown contacts."
      bullets={[
        "Max 3 SKUs per request",
        "Free for qualified HoReCa leads",
        "Charged at-cost for export",
        "7-day dispatch SLA",
      ]}
      primaryCta={{ label: "Request a sample", href: "/quote" }}
    />
  );
}
