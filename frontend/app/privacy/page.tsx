import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Privacy() {
  return (
    <PlaceholderPage
      eyebrow="Legal"
      title="Privacy policy."
      description="We take your privacy seriously. This policy describes how we collect, use, and protect your data in compliance with the Digital Personal Data Protection (DPDP) Act 2023 and other applicable regulations."
      bullets={["DPDP Act 2023 compliance", "Secure data storage and encryption", "Transparent data processing policy"]}
    />
  );
}
