import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/marketing/CTASection";
import { RelatedOffers } from "@/components/marketing/RelatedOffers";
import { ConversionCta } from "@/components/marketing/ConversionCta";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { CTAWithTrust } from "@/components/ui/CTAWithTrust";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { ContactEmailLink } from "@/components/ui/ContactEmailLink";
import {
  getAllProductSlugs,
  getAllProducts,
  getProductBySlug,
  getProductWithContent,
} from "@/lib/content/products";
import { productToPreviewItem } from "@/lib/content/preview";
import { contactMailtoForProduct, PRIMARY_CTA } from "@/lib/constants";
import { contactInquiryHref } from "@/lib/leads/inquiry";
import { createMetadata } from "@/lib/seo/metadata";
import { TRUST_COPY } from "@/lib/trust-copy";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return createMetadata({
    title: product.title,
    description: product.description,
    path: `/products/${product.slug}`,
    seoTitle: product.seoTitle,
    seoDescription: product.seoDescription,
  });
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductWithContent(slug);
  if (!product) notFound();

  const inquiryHref = contactInquiryHref({ product: product.slug });
  const productMailto = contactMailtoForProduct(product.title);
  const related = getAllProducts()
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3)
    .map(productToPreviewItem);

  return (
    <>
      <div className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white">
        <Container className="py-14 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/products"
              className="text-sm font-medium text-brand-700 hover:text-brand-800"
            >
              ← Back to products
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge variant="brand">{product.category}</Badge>
              {product.featured ? <Badge>Popular</Badge> : null}
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              {product.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              {product.description}
            </p>
            <p className="mt-4 text-2xl font-bold text-navy-900">
              {product.priceDisplay}
            </p>
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-8">
              <CTAWithTrust trust={TRUST_COPY.product}>
                <ConversionCta
                  href={inquiryHref}
                  size="lg"
                  className="w-full sm:w-auto"
                  offerKind="product"
                  offerSlug={product.slug}
                >
                  Request this product
                </ConversionCta>
              </CTAWithTrust>
              <Link
                href={PRIMARY_CTA.href}
                className="self-center text-sm font-semibold text-brand-700 hover:text-brand-800 sm:self-auto sm:pt-3"
              >
                Or start with the free checklist →
              </Link>
            </div>
          </div>
        </Container>
      </div>

      <Section>
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Prose>{product.content}</Prose>
          </div>
          <Card className="h-fit lg:sticky lg:top-24">
            <h2 className="text-lg font-semibold text-navy-900">Included</h2>
            <ul className="mt-4 space-y-3">
              {product.features.map((feature) => (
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
            <CTAWithTrust trust={TRUST_COPY.product} className="mt-6">
              <ConversionCta
                href={inquiryHref}
                className="w-full"
                offerKind="product"
                offerSlug={product.slug}
              >
                Request this product
              </ConversionCta>
            </CTAWithTrust>
            <p className="mt-3 text-xs text-slate-500">
              Prefer email?{" "}
              <a
                href={productMailto}
                className="font-medium text-brand-700 hover:text-brand-800"
              >
                Email us to order
              </a>
              . Questions? <ContactEmailLink className="text-xs font-medium" />.
            </p>
          </Card>
        </div>
      </Section>

      <RelatedOffers
        title="More self-serve tools"
        description="Other downloads that pair well with this product."
        items={related}
        basePath="/products"
        linkLabel="View product"
      />

      <CTASection
        title="Need personalized help instead?"
        description="Browse one-on-one services if a template alone isn't enough for your situation."
        primaryHref="/services"
        primaryLabel="View services"
        primaryTrust={TRUST_COPY.service}
        secondaryHref={PRIMARY_CTA.href}
        secondaryLabel={PRIMARY_CTA.label}
        secondaryTrust={TRUST_COPY.checklist}
      />
    </>
  );
}
