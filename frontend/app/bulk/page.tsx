import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Bulk() {
  return (
    <PlaceholderPage
      eyebrow="Bulk &amp; foodservice"
      title="The B2B hub."
      description="Round 1 placeholder. The /bulk page will host the MOQ matrix, format explainers (tetra vs BIB vs drum vs IBC), the inline quote card, and the cert strip. It is the single most important B2B page in the IA — the one most paid traffic will land on."
      bullets={[
        "MOQ matrix across three flagship SKUs",
        "Format explainers with pack dimensions",
        "Certifications relevant to channel",
        "Inline quote form",
      ]}
      primaryCta={{ label: "Request a bulk quote", href: "/quote" }}
    />
  );
}
