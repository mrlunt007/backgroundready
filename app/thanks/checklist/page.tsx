import type { Metadata } from "next";
import { RelatedOffers } from "@/components/marketing/RelatedOffers";
import { ThankYouPanel } from "@/components/marketing/ThankYouPanel";
import { ThankYouTracker } from "@/components/marketing/ThankYouTracker";
import { getAllServices } from "@/lib/content/services";
import { serviceToPreviewItem } from "@/lib/content/preview";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Checklist sent",
  description: `Your free checklist from ${SITE_NAME} is on the way to your inbox.`,
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams: Promise<{ already?: string; newsletter?: string }>;
};

export default async function ChecklistThanksPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const alreadySent = params.already === "1";
  const newsletterConfirm = params.newsletter === "1";
  const services = getAllServices().slice(0, 3).map(serviceToPreviewItem);

  return (
    <>
      <ThankYouTracker page="checklist" />
      <ThankYouPanel
        eyebrow="Checklist request received"
        title="Check your email"
        description={
          alreadySent
            ? "We've already emailed this checklist recently. Please check your inbox for the PDF."
            : "We've sent your free Background Check Readiness Checklist to your inbox. Please check your email to download the PDF."
        }
        notes={[
          "No on-page download — the PDF arrives by email only.",
          "If you don't see it, check spam or promotions.",
          ...(newsletterConfirm
            ? ["Confirm the separate newsletter email if you opted in."]
            : []),
        ]}
        primaryAction={{ href: "/services", label: "Browse paid services" }}
        secondaryAction={{ href: "/", label: "Back to home", variant: "outline" }}
      />
      <RelatedOffers
        eyebrow="Optional next step"
        title="Need personalized help?"
        description="The checklist is a strong start. If you want hands-on support, these services are ready when you are."
        items={services}
        basePath="/services"
        linkLabel="View service"
      />
    </>
  );
}
