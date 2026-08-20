import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Quote() {
  return (
    <PlaceholderPage
      eyebrow="Quote request"
      title="Five steps. One business-day reply."
      description="Round 1 placeholder. The quote flow is a 5-step Server Action pipeline: identity → company type → product interest → delivery & timing → contact + consent. Round 2 will wire Server Action + Zod + Resend + Postgres. The inline 4-field card on the homepage already captures qualified leads today."
      bullets={[
        "Step 1 — Identity",
        "Step 2 — Company type",
        "Step 3 — Product interest",
        "Step 4 — Delivery & timing",
        "Step 5 — Contact + consent",
      ]}
      primaryCta={{ label: "Use the inline card on the homepage", href: "/" }}
    />
  );
}
