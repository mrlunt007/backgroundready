import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleDisclaimer } from "@/components/blog/ArticleDisclaimer";
import { ArticleJsonLd } from "@/components/blog/ArticleJsonLd";
import { BlogBreadcrumbs } from "@/components/blog/BlogBreadcrumbs";
import { BlogEmailSignup } from "@/components/blog/BlogEmailSignup";
import { KeyTakeaways } from "@/components/blog/KeyTakeaways";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";
import { RelatedArticles } from "@/components/blog/RelatedArticles";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { RelatedOffers } from "@/components/marketing/RelatedOffers";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import {
  getAdjacentBlogPosts,
  getAllBlogSlugs,
  getBlogPostBySlug,
  getBlogPostWithContent,
  getRelatedBlogPosts,
} from "@/lib/content/blog";
import { formatBlogDate } from "@/lib/content/blog-dates";
import {
  formatBlogTagLabel,
  getBlogTopicHref,
} from "@/lib/content/blog-topics";
import { getRelatedServicesForBlogPost } from "@/lib/content/blog-offers";
import { createMetadata } from "@/lib/seo/metadata";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return createMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription,
    canonicalUrl: post.canonicalUrl,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.lastUpdated ?? post.date,
    authors: post.author ? [post.author.name] : undefined,
    tags: post.tags,
    image: post.image?.src,
    imageAlt: post.image?.alt,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostWithContent(slug);
  if (!post) notFound();

  const relatedPosts = getRelatedBlogPosts(slug);
  const relatedServices = getRelatedServicesForBlogPost({
    slug: post.slug,
    tags: post.tags,
  });
  const adjacent = getAdjacentBlogPosts(slug);
  const publishedLabel = formatBlogDate(post.date);
  const updatedLabel =
    post.lastUpdated && post.lastUpdated !== post.date
      ? formatBlogDate(post.lastUpdated)
      : null;
  const primaryTag = post.tags[0];

  return (
    <>
      <ArticleJsonLd post={post} />
      <ReadingProgressBar />

      <div className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white">
        <Container className="py-14 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <BlogBreadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Guides", href: "/blog" },
                ...(primaryTag
                  ? [
                      {
                        label: formatBlogTagLabel(primaryTag),
                        href: getBlogTopicHref(primaryTag),
                      },
                    ]
                  : []),
                { label: post.title },
              ]}
            />
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {primaryTag ? (
                <Link href={getBlogTopicHref(primaryTag)}>
                  <Badge variant="brand">{formatBlogTagLabel(primaryTag)}</Badge>
                </Link>
              ) : null}
              {post.featured ? <Badge>Featured</Badge> : null}
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              {post.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-500">
              {post.author ? (
                <span>
                  By{" "}
                  <Link href="/about" className="font-medium text-slate-700 hover:text-[var(--brand-primary-dark)]">
                    {post.author.name}
                  </Link>
                  {post.author.title ? `, ${post.author.title}` : ""}
                </span>
              ) : null}
              <time dateTime={post.date}>Published {publishedLabel}</time>
              {updatedLabel ? (
                <time dateTime={post.lastUpdated}>Last updated {updatedLabel}</time>
              ) : null}
              <span>{post.readingTime}</span>
            </div>
          </div>
        </Container>
      </div>

      {post.image ? (
        <Container className="pt-10">
          <div className="relative mx-auto aspect-[16/9] max-w-5xl overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-100 shadow-lg shadow-slate-900/10">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          </div>
        </Container>
      ) : null}

      <Section containerClassName="max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents headings={post.tocHeadings} />
            </div>
          </aside>

          <article className="min-w-0 max-w-3xl lg:max-w-none">
            <div className="mb-8 space-y-6">
              <KeyTakeaways items={post.keyTakeaways} />
              <TableOfContents headings={post.tocHeadings} compact />
            </div>
            <Prose>{post.content}</Prose>
            <ArticleDisclaimer />
            {post.tags.length > 0 ? (
              <div className="mt-10 flex flex-wrap gap-2 border-t border-slate-100 pt-8">
                {post.tags.map((tag) => (
                  <Link key={tag} href={getBlogTopicHref(tag)}>
                    <Badge variant="muted">{formatBlogTagLabel(tag)}</Badge>
                  </Link>
                ))}
              </div>
            ) : null}

            {adjacent.previous || adjacent.next ? (
              <nav
                aria-label="More guides"
                className="mt-10 grid gap-4 border-t border-slate-100 pt-8 sm:grid-cols-2"
              >
                {adjacent.previous ? (
                  <Link
                    href={`/blog/${adjacent.previous.slug}`}
                    className="rounded-2xl border border-slate-200 px-5 py-4 hover:border-[var(--brand-primary)]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Previous guide
                    </p>
                    <p className="mt-2 font-medium text-navy-900">
                      {adjacent.previous.title}
                    </p>
                  </Link>
                ) : (
                  <span />
                )}
                {adjacent.next ? (
                  <Link
                    href={`/blog/${adjacent.next.slug}`}
                    className="rounded-2xl border border-slate-200 px-5 py-4 text-right hover:border-[var(--brand-primary)]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Next guide
                    </p>
                    <p className="mt-2 font-medium text-navy-900">
                      {adjacent.next.title}
                    </p>
                  </Link>
                ) : null}
              </nav>
            ) : null}
          </article>
        </div>
      </Section>

      <RelatedOffers
        eyebrow="If you want help"
        title="Related services"
        description="Prefer personalized assistance instead of doing everything yourself? These options match this article."
        items={relatedServices}
        basePath="/services"
        linkLabel="View service"
      />

      <RelatedArticles posts={relatedPosts} />
      <BlogEmailSignup />
    </>
  );
}
