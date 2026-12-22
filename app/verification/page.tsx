import type { Metadata } from "next";
import { CTASection } from "@/components/marketing/CTASection";
import { PageHeader } from "@/components/layout/PageHeader";
import { VerificationExplainerSection } from "@/components/marketing/VerificationExplainerSection";
import { VerificationFreezeServiceSection } from "@/components/marketing/VerificationFreezeServiceSection";
import { VerificationHelpSection } from "@/components/marketing/VerificationHelpSection";
import { VIDEOS } from "@/lib/images";
import { createMetadata } from "@/lib/seo/metadata";
import { TRUST_COPY } from "@/lib/trust-copy";

export const metadata: Metadata = createMetadata({
  title: "Employment Verification",
  seoTitle: "How Employment Verification Works",
  description:
    "Learn how employment background checks verify work history, where verifiers call, and how BackgroundReady helps you prepare with accurate records.",
  path: "/verification",
});

export default function VerificationPage() {
  const typingVideo = VIDEOS.typingOnLaptop;

  return (
    <>
      <PageHeader
        eyebrow="Employment verification"
        title="How employment verification works—and how we help"
        description="Most checks do not go where you expect. If your search started with TWN, a TWN report, or a TWN freeze, understanding verification is the first step to documenting real work history and avoiding unnecessary delays."
        align="split"
        video={{
          src: typingVideo.src,
          alt: typingVideo.alt,
          aspect: "portrait",
        }}
      />
      <VerificationExplainerSection />
      <VerificationFreezeServiceSection />
      <VerificationHelpSection />
      <CTASection
        title="Need help preparing for verification?"
        description="Start with a background record review, employment data freeze assistance, or the free checklist. We help you present accurate history."
        primaryHref="/services/record-review"
        primaryLabel="Review my work history"
        primaryTrust={TRUST_COPY.service}
        secondaryHref="/services/employment-data-freeze"
        secondaryLabel="Employment data freeze help"
        secondaryTrust={TRUST_COPY.service}
      />
    </>
  );
}
