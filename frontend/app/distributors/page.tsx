import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Distributors() {
  return (
    <PlaceholderPage
      eyebrow="Distributor programme"
      title="Partner with OatMagic."
      description="Round 1 placeholder. The /distributors page will host the territory map, margin philosophy, exclusivity policy, onboarding steps, and the distributor enquiry form. Distributor deals route to a separate sales pipeline from HoReCa."
      bullets={[
        "Territory map & region allocation",
        "Margin philosophy & exclusivity policy",
        "Onboarding steps for new partners",
        "Distributor enquiry form",
      ]}
      primaryCta={{ label: "Become a distributor", href: "/quote" }}
    />
  );
}
