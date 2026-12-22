import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/marketing/ContactForm";
import { ContactEmailLink } from "@/components/ui/ContactEmailLink";
import { TrustMicroCopy } from "@/components/ui/TrustMicroCopy";
import { Section } from "@/components/ui/Section";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constants";
import { getAllProducts } from "@/lib/content/products";
import { getAllServices } from "@/lib/content/services";
import { IMAGES } from "@/lib/images";
import {
  productInquiryValue,
  serviceInquiryValue,
  type InquiryTopicOption,
} from "@/lib/leads/inquiry";
import { getOrganizationSchema } from "@/lib/seo/organization-schema";
import { TRUST_COPY } from "@/lib/trust-copy";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with the ${SITE_NAME} team at ${CONTACT_EMAIL}.`,
};

const contactReasons = [
  "Questions about products or services",
  "Partnership or media inquiries",
  "Feedback on articles and guides",
  "Help with your checklist download",
];

function buildTopicOptions(): InquiryTopicOption[] {
  const services = getAllServices().map((service) => ({
    kind: "service" as const,
    slug: service.slug,
    label: service.title,
    value: serviceInquiryValue(service.slug),
  }));
  const products = getAllProducts().map((product) => ({
    kind: "product" as const,
    slug: product.slug,
    label: product.title,
    value: productInquiryValue(product.slug),
  }));
  return [...services, ...products];
}

export default function ContactPage() {
  const topicOptions = buildTopicOptions();
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${SITE_NAME}`,
    url: `${SITE_URL}/contact`,
    description: `Contact the ${SITE_NAME} team.`,
    mainEntity: getOrganizationSchema(),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        description="Tell us which service or product you need. We'll respond within two business days. Please do not send Social Security numbers, account credentials, or tax documents."
        align="split"
        image={{
          src: IMAGES.handshakeOffer.src,
          alt: IMAGES.handshakeOffer.alt,
          aspect: "wide",
        }}
      />

      <Section containerClassName="max-w-2xl">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
              Loading contact form…
            </div>
          }
        >
          <ContactForm topicOptions={topicOptions} />
        </Suspense>

        <ul className="mt-10 space-y-3">
          {contactReasons.map((reason) => (
            <li key={reason} className="flex gap-2 text-sm text-slate-600">
              <span className="text-brand-600" aria-hidden>
                ✓
              </span>
              {reason}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-slate-500">
          Prefer email? <ContactEmailLink withSubject />
        </p>

        <TrustMicroCopy className="mt-10 border-t border-slate-100 pt-8">
          {TRUST_COPY.contact}
        </TrustMicroCopy>
      </Section>
    </>
  );
}
