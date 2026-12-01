import type { Metadata } from "next";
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
import { getAllBlogPosts } from "@/lib/content/blog";
import { getAllProducts } from "@/lib/content/products";
import {
  blogPostToPreviewItem,
  pickFeatured,
  productToPreviewItem,
  serviceToPreviewItem,
} from "@/lib/content/preview";
import { getAllServices } from "@/lib/content/services";
import { PRIMARY_CTA, SECONDARY_CTA } from "@/lib/constants";
import { TRUST_COPY } from "@/lib/trust-copy";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: "Employment Background Check Preparation",
  seoTitle: "Pass Employment Verification Checks with Confidence",
  description:
    "Prepare for employment background checks with organized work history, gap explanations, and reference prep. Free checklist and guides for job seekers.",
  seoDescription:
    "Learn how employment verification works and get screening-ready. Organize your work history, explain gaps honestly, and align references before the check starts.",
  path: "/",
});

export default function HomePage() {
  const services = getAllServices().map(serviceToPreviewItem);
  const products = getAllProducts().map(productToPreviewItem);
  const featuredPosts = pickFeatured(getAllBlogPosts()).map(blogPostToPreviewItem);

  return (
    <>
      <HomeJsonLd />
      <HeroSection />
      <VerificationPitchSection />
      <PreviewGridSection
        id="services"
        eyebrow="Paid services"
        title="Personalized help when you need it"
        description="Work with BackgroundReady on employment verification challenges—clear pricing, confidential support."
        items={services}
        basePath="/services"
        viewAllHref="/services"
        viewAllLabel="View all services"
        linkLabel="View service"
        variant="muted"
        detailPagesEnabled
      />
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
      <HowItWorksSection />
      <PainPointSection />
      <PreviewGridSection
        id="articles"
        eyebrow="Blog & resources"
        title="Featured articles"
        description="Clear, actionable reads on background checks, gaps, references, and interviews."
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
      <TrustSignalsSection />
      <FAQSection />
      <CTASection
        title="Ready to get verified?"
        description="Reach out and we'll walk you through how our verification process works for your situation."
        primaryHref={SECONDARY_CTA.href}
        primaryLabel={SECONDARY_CTA.label}
        primaryTrust={TRUST_COPY.contact}
        secondaryHref={PRIMARY_CTA.href}
        secondaryLabel={PRIMARY_CTA.label}
        secondaryTrust={TRUST_COPY.checklist}
      />
    </>
  );
}
