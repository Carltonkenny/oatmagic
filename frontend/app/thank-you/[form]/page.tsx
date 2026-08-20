import { PlaceholderPage } from "@/components/layout/placeholder-page";

const FORM_NAMES = ["quote", "sample", "distributor", "contact"] as const;

export default async function ThankYou({
  params,
}: {
  params: Promise<{ form: string }>;
}) {
  const { form } = await params;
  const valid = (FORM_NAMES as readonly string[]).includes(form);
  const label = valid ? form : "enquiry";

  return (
    <PlaceholderPage
      eyebrow="Submission received"
      title={`Thanks — your ${label} is in.`}
      description="Round 1 placeholder. The thank-you page will host the SLA headline (we reply within 1 business day), the next-step checklist, WhatsApp short-cut, and a magic-link resender for abandoned drafts."
      bullets={[
        "SLA: 1 business day",
        "Transactional email within 60 seconds (Round 2)",
        "Magic-link resender for abandoned drafts",
        "WhatsApp short-cut for urgent replies",
      ]}
      primaryCta={{ label: "Back to home", href: "/" }}
    />
  );
}
