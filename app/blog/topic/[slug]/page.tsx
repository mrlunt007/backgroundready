import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogBreadcrumbs } from "@/components/blog/BlogBreadcrumbs";
import { BlogIndexJsonLd } from "@/components/blog/BlogIndexJsonLd";
import { BlogTopicNav } from "@/components/blog/BlogTopicNav";
import { CTASection } from "@/components/marketing/CTASection";
import { BlogCard } from "@/components/marketing/BlogCard";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  getBlogPostsByTag,
  getBlogTopicsWithCounts,
} from "@/lib/content/blog";
import { getBlogTopic } from "@/lib/content/blog-topics";
import { BLOG_IMAGES } from "@/lib/images";
import { createMetadata } from "@/lib/seo/metadata";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getBlogTopicsWithCounts().map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic =
    getBlogTopic(slug) ??
    getBlogTopicsWithCounts().find((item) => item.slug === slug);
  if (!topic) return {};

  return createMetadata({
    title: topic.title,
    seoTitle: topic.seoTitle,
    description: topic.description,
    seoDescription: topic.seoDescription,
    path: `/blog/topic/${topic.slug}`,
    image: BLOG_IMAGES.guidesHub.src,
    imageAlt: BLOG_IMAGES.guidesHub.alt,
  });
}

export default async function BlogTopicPage({ params }: PageProps) {
  const { slug } = await params;
  const topics = getBlogTopicsWithCounts();
  const topic =
    getBlogTopic(slug) ?? topics.find((item) => item.slug === slug);
  const posts = getBlogPostsByTag(slug);

  if (!topic || posts.length === 0) notFound();

  return (
    <>
      <BlogIndexJsonLd
        posts={posts}
        title={topic.seoTitle}
        description={topic.seoDescription}
        path={`/blog/topic/${topic.slug}`}
      />

      <div className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white">
        <Container className="py-14 sm:py-20">
          <BlogBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Guides", href: "/blog" },
              { label: topic.label },
            ]}
          />
          <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-brand-700">
            Topic
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
            {topic.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
            {topic.description}
          </p>
        </Container>
      </div>

      <Section>
        <div className="space-y-10">
          <BlogTopicNav topics={topics} activeSlug={topic.slug} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard
                key={post.slug}
                title={post.title}
                description={post.description}
                readingTime={post.readingTime}
                tag={post.tags[0]}
                featured={post.featured}
                href={`/blog/${post.slug}`}
                date={post.lastUpdated ?? post.date}
                image={post.image}
              />
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        title="Prepare while you read"
        description="Download the free checklist and start organizing your work history today."
      />
    </>
  );
}
