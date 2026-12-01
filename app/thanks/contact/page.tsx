import type { Metadata } from "next";
import { RelatedOffers } from "@/components/marketing/RelatedOffers";
import { ThankYouPanel } from "@/components/marketing/ThankYouPanel";
import { ThankYouTracker } from "@/components/marketing/ThankYouTracker";
import {
  getAllServices,
  getServiceBySlug,
} from "@/lib/content/services";
import { serviceToPreviewItem } from "@/lib/content/preview";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Message sent",
  description: `Thanks for contacting ${SITE_NAME}. We'll respond within two business days.`,
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams: Promise<{ kind?: string; slug?: string }>;
};

export default async function ContactThanksPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const inquiredService =
    params.kind === "service" && params.slug
      ? getServiceBySlug(params.slug)
      : undefined;

  const related = getAllServices()
    .filter((service) => service.slug !== inquiredService?.slug)
    .slice(0, 3)
    .map(serviceToPreviewItem);

  return (
    <>
      <ThankYouTracker
        page="contact"
        kind={params.kind}
        slug={params.slug}
      />
      <ThankYouPanel
        eyebrow="Message received"
        title="Thank you"
        description={
          inquiredService
            ? `Your inquiry about ${inquiredService.title} is on its way. We typically respond within two business days with next steps.`
            : "Your message is on its way. We typically respond within two business days."
        }
        notes={[
          "No payment is required until we confirm the right option for you.",
          "You can keep browsing services or start with the free checklist while you wait.",
        ]}
        primaryAction={{
          href: inquiredService
            ? `/services/${inquiredService.slug}`
            : "/services",
          label: inquiredService ? "Review that service" : "Browse services",
        }}
        secondaryAction={{
          href: "/checklist",
          label: "Get the free checklist",
          variant: "outline",
        }}
      />
      <RelatedOffers
        eyebrow="While you wait"
        title="Explore related help"
        description="These options are available if you want to keep learning before we reply."
        items={related}
        basePath="/services"
        linkLabel="View service"
      />
    </>
  );
}
