import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/marketing/CTASection";
import { RelatedOffers } from "@/components/marketing/RelatedOffers";
import { ConversionCta } from "@/components/marketing/ConversionCta";
import { CTAWithTrust } from "@/components/ui/CTAWithTrust";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { serviceToPreviewItem } from "@/lib/content/preview";
import {
  getAllServices,
  getAllServiceSlugs,
  getServiceBySlug,
  getServiceWithContent,
} from "@/lib/content/services";
import { PRIMARY_CTA } from "@/lib/constants";
import { contactInquiryHref } from "@/lib/leads/inquiry";
import { createMetadata } from "@/lib/seo/metadata";
import { TRUST_COPY } from "@/lib/trust-copy";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return createMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    seoTitle: service.seoTitle,
    seoDescription: service.seoDescription,
  });
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceWithContent(slug);
  if (!service) notFound();

  const inquiryHref = contactInquiryHref({ service: service.slug });
  const related = getAllServices()
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3)
    .map(serviceToPreviewItem);
  const startingPrice = service.pricing[0];

  return (
    <>
      <div className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white">
        <Container className="py-14 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/services"
              className="text-sm font-medium text-brand-700 hover:text-brand-800"
            >
              ← Back to services
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge variant="brand">{service.category}</Badge>
              {service.featured ? <Badge>Most requested</Badge> : null}
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              {service.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              {service.description}
            </p>

            {startingPrice ? (
              <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-brand-100 bg-brand-50/50 px-4 py-3 lg:hidden">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                    Starting at
                  </p>
                  <p className="text-lg font-bold text-navy-900">
                    {startingPrice.price}
                  </p>
                </div>
                <ConversionCta
                  href={inquiryHref}
                  size="sm"
                  className="ml-auto"
                  offerKind="service"
                  offerSlug={service.slug}
                >
                  {service.ctaLabel}
                </ConversionCta>
              </div>
            ) : null}

            <CTAWithTrust trust={TRUST_COPY.service} className="mt-8 hidden lg:block">
              <ConversionCta
                href={inquiryHref}
                size="lg"
                offerKind="service"
                offerSlug={service.slug}
              >
                {service.ctaLabel}
              </ConversionCta>
            </CTAWithTrust>
          </div>
        </Container>
      </div>

      <Section>
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="space-y-10 lg:col-span-2">
              <Prose>{service.content}</Prose>

              {service.faqs.length > 0 ? (
                <div>
                  <h2 className="text-xl font-bold text-navy-900">
                    Frequently asked questions
                  </h2>
                  <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white">
                    {service.faqs.map((faq) => (
                      <details key={faq.question} className="group px-5 py-4">
                        <summary className="cursor-pointer list-none text-sm font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                          {faq.question}
                        </summary>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              ) : null}

              {service.processSteps.length > 0 ? (
                <div>
                  <h2 className="text-xl font-bold text-navy-900">How it works</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {service.processSteps.map((step, index) => (
                      <Card key={step.title}>
                        <span className="text-sm font-bold text-brand-600">
                          Step {index + 1}
                        </span>
                        <h3 className="mt-2 font-semibold text-navy-900">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600">
                          {step.description}
                        </p>
                      </Card>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="space-y-6">
              {service.pricing.map((tier) => (
                <Card key={tier.name} className="border-brand-100">
                  <p className="text-sm font-semibold text-brand-700">{tier.name}</p>
                  <p className="mt-1 text-2xl font-bold text-navy-900">{tier.price}</p>
                  <p className="mt-2 text-sm text-slate-600">{tier.description}</p>
                  {tier.features.length > 0 ? (
                    <ul className="mt-4 space-y-2">
                      {tier.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex gap-2 text-sm text-slate-600"
                        >
                          <span className="text-brand-600" aria-hidden>
                            ✓
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </Card>
              ))}

              {service.deliverables.length > 0 ? (
                <Card>
                  <h2 className="text-lg font-semibold text-navy-900">
                    Deliverables
                  </h2>
                  <ul className="mt-4 space-y-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2 text-sm text-slate-600"
                      >
                        <span className="text-brand-600" aria-hidden>
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              ) : null}

              {service.idealFor.length > 0 ? (
                <Card>
                  <h2 className="text-lg font-semibold text-navy-900">Ideal for</h2>
                  <ul className="mt-4 space-y-2">
                    {service.idealFor.map((item) => (
                      <li key={item} className="text-sm text-slate-600">
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              ) : null}

              <CTAWithTrust trust={TRUST_COPY.service}>
                <ConversionCta
                  href={inquiryHref}
                  className="w-full"
                  offerKind="service"
                  offerSlug={service.slug}
                >
                  {service.ctaLabel}
                </ConversionCta>
              </CTAWithTrust>
            </div>
          </div>
        </div>
      </Section>

      <RelatedOffers
        title="Other ways we can help"
        description="Explore related services if this option isn't quite the right fit."
        items={related}
        basePath="/services"
        linkLabel="View service"
      />

      <CTASection
        title="Want a lighter start?"
        description="Download the free checklist first, then book a service when you're ready for personalized help."
        primaryHref={PRIMARY_CTA.href}
        primaryLabel={PRIMARY_CTA.label}
        primaryTrust={TRUST_COPY.checklist}
        secondaryHref={inquiryHref}
        secondaryLabel={service.ctaLabel}
        secondaryTrust={TRUST_COPY.service}
      />
    </>
  );
}
