import type { Metadata } from "next";
import { CTASection } from "@/components/marketing/CTASection";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { ContactEmailLink } from "@/components/ui/ContactEmailLink";
import { CTAWithTrust } from "@/components/ui/CTAWithTrust";
import { Card } from "@/components/ui/Card";
import { PreviewCard } from "@/components/ui/PreviewCard";
import { Section } from "@/components/ui/Section";
import {
  getServicesByCategory,
  getUncategorizedServices,
} from "@/lib/content/service-categories";
import { serviceToPreviewItem } from "@/lib/content/preview";
import { PRIMARY_CTA, SITE_NAME } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { contactInquiryHref } from "@/lib/leads/inquiry";
import { TRUST_COPY } from "@/lib/trust-copy";

export const metadata: Metadata = {
  title: "Services",
  description: `Employment verification, data privacy, and background-check preparation services from ${SITE_NAME}.`,
};

const processSteps = [
  {
    step: "01",
    title: "Pick a service",
    description:
      "Review the deliverables, price, and process on each service page before you reach out.",
  },
  {
    step: "02",
    title: "Share your timeline",
    description:
      "Walk us through your real work history, gaps, and any concerns before screening.",
  },
  {
    step: "03",
    title: "Get a clear action plan",
    description:
      "We flag inconsistencies, privacy steps, and talking points so you can move forward prepared.",
  },
];

export default function ServicesIndexPage() {
  const categories = getServicesByCategory();
  const uncategorized = getUncategorizedServices();

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Paid help for verification, privacy, and screening prep"
        description="Each service is built around your real work history. Review what you receive, how the process works, and the current price before you book."
        align="split"
        image={{
          src: IMAGES.handshakeOutdoor.src,
          alt: IMAGES.handshakeOutdoor.alt,
          aspect: "wide",
        }}
      >
        <CTAWithTrust trust={TRUST_COPY.service}>
          <Button href={contactInquiryHref()} size="lg">
            Request a consultation
          </Button>
        </CTAWithTrust>
      </PageHeader>

      {categories.map((category, index) => (
        <Section key={category.id} variant={index % 2 === 0 ? "muted" : "default"}>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
              Service category
            </p>
            <h2 className="mt-2 text-2xl font-bold text-navy-900 sm:text-3xl">
              {category.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {category.description}
            </p>
          </div>
          <div
            className={
              category.services.length === 1
                ? "mt-10 max-w-xl"
                : "mt-10 grid gap-6 md:grid-cols-2"
            }
          >
            {category.services.map((service) => (
              <PreviewCard
                key={service.slug}
                item={serviceToPreviewItem(service)}
                href={`/services/${service.slug}`}
                linkLabel="View service"
              />
            ))}
          </div>
        </Section>
      ))}

      {uncategorized.length > 0 ? (
        <Section>
          <div className="grid gap-6 md:grid-cols-2">
            {uncategorized.map((service) => (
              <PreviewCard
                key={service.slug}
                item={serviceToPreviewItem(service)}
                href={`/services/${service.slug}`}
                linkLabel="View service"
              />
            ))}
          </div>
        </Section>
      ) : null}

      <Section>
        <h2 className="text-center text-2xl font-bold text-navy-900 sm:text-3xl">
          How it works
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {processSteps.map((item) => (
            <Card key={item.step} className="text-center">
              <span className="text-3xl font-bold text-brand-200">{item.step}</span>
              <h3 className="mt-4 text-lg font-semibold text-navy-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-slate-600">
          Questions? Email <ContactEmailLink className="text-sm" />.
        </p>
      </Section>

      <CTASection
        title="Not sure which service fits?"
        description="Download the free checklist first, or contact us and we will point you to the right option."
        primaryHref={PRIMARY_CTA.href}
        primaryLabel={PRIMARY_CTA.label}
        primaryTrust={TRUST_COPY.checklist}
        secondaryHref={contactInquiryHref()}
        secondaryLabel="Request a consultation"
        secondaryTrust={TRUST_COPY.service}
      />
    </>
  );
}
