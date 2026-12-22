import type { Metadata } from "next";
import { AudienceSection } from "@/components/marketing/AudienceSection";
import { BoundariesSection } from "@/components/marketing/BoundariesSection";
import { CTASection } from "@/components/marketing/CTASection";
import { FAQSection } from "@/components/marketing/FAQSection";
import { HeroSection } from "@/components/marketing/HeroSection";
import { HomeJsonLd } from "@/components/marketing/HomeJsonLd";
import { HowItWorksSection } from "@/components/marketing/HowItWorksSection";
import { PainPointSection } from "@/components/marketing/PainPointSection";
import { PreviewGridSection } from "@/components/marketing/PreviewGridSection";
import { TrustSignalsSection } from "@/components/marketing/TrustSignalsSection";
import { VerificationPitchSection } from "@/components/marketing/VerificationPitchSection";
import { getHomepageGuidePosts } from "@/lib/content/blog";
import { getAllProducts } from "@/lib/content/products";
import {
  blogPostToPreviewItem,
  productToPreviewItem,
  serviceToPreviewItem,
} from "@/lib/content/preview";
import { getAllServices } from "@/lib/content/services";
import { CONSULT_CTA, SERVICES_CTA } from "@/lib/constants";
import { TRUST_COPY } from "@/lib/trust-copy";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: "Employment Verification and Career Support",
  seoTitle: "Employment Verification Help for Real Work History",
  description:
    "Prepare for employment background checks with organized work history, employment data privacy help, and honest career support. Services, products, and a free checklist.",
  seoDescription:
    "BackgroundReady helps professionals organize real work history, protect employment data, and prepare for employment verification and background checks.",
  path: "/",
});

export default function HomePage() {
  const services = getAllServices().map(serviceToPreviewItem);
  const products = getAllProducts().map(productToPreviewItem);
  const featuredPosts = getHomepageGuidePosts().map(blogPostToPreviewItem);

  return (
    <>
      <HomeJsonLd />
      <HeroSection />
      <VerificationPitchSection />
      <PreviewGridSection
        id="services"
        eyebrow="Paid services"
        title="Start with the service that matches your situation"
        description="Clear pricing for employment data privacy, background record reviews, and screening-focused interview practice."
        items={services}
        basePath="/services"
        viewAllHref="/services"
        viewAllLabel="View all services"
        linkLabel="View service"
        variant="muted"
        detailPagesEnabled
      />
      <PainPointSection />
      <AudienceSection />
      <HowItWorksSection />
      <PreviewGridSection
        id="products"
        eyebrow="Self-serve products"
        title="Tools you can use on your own"
        description="Practical downloads for organizing your history and explaining gaps before screening starts."
        items={products}
        basePath="/products"
        viewAllHref="/products"
        viewAllLabel="View all products"
        linkLabel="View product"
        detailPagesEnabled
      />
      <TrustSignalsSection />
      <PreviewGridSection
        id="articles"
        eyebrow="Free resources"
        title="TWN freeze and Work Number guides"
        description="Start with the TWN freeze walkthrough, what TWN means, and how to get your TWN report before a background check."
        items={featuredPosts}
        basePath="/blog"
        viewAllHref="/blog"
        viewAllLabel="View all articles"
        linkLabel="Read article"
        variant="offWhite"
        cardVariant="blog"
        detailPagesEnabled
      />
      <BoundariesSection />
      <FAQSection />
      <CTASection
        title="Ready to get organized for screening?"
        description="Choose a service, request a consultation, or start with the free checklist. We help with real work history—not invented records."
        primaryHref={SERVICES_CTA.href}
        primaryLabel={SERVICES_CTA.label}
        primaryTrust={TRUST_COPY.service}
        secondaryHref={CONSULT_CTA.href}
        secondaryLabel={CONSULT_CTA.label}
        secondaryTrust={TRUST_COPY.contact}
      />
    </>
  );
}
