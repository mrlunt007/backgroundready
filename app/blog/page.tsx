import type { Metadata } from "next";
import { BlogIndexJsonLd } from "@/components/blog/BlogIndexJsonLd";
import { BlogSearchForm } from "@/components/blog/BlogSearchForm";
import { BlogTopicNav } from "@/components/blog/BlogTopicNav";
import { FeaturedBlogPost } from "@/components/blog/FeaturedBlogPost";
import { LearningPaths } from "@/components/blog/LearningPaths";
import { CTASection } from "@/components/marketing/CTASection";
import { BlogCard } from "@/components/marketing/BlogCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getAllBlogPosts,
  getBlogTopicsWithCounts,
  searchBlogPosts,
} from "@/lib/content/blog";
import { BLOG_IMAGES } from "@/lib/images";
import { createMetadata } from "@/lib/seo/metadata";

const BLOG_TITLE = "TWN Freeze, Work Number, and Background Check Guides";
const BLOG_DESCRIPTION =
  "Guides on TWN freeze, what TWN means, how to get a TWN report, and what a background check shows before screening starts.";

type PageProps = {
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const query = q?.trim();

  if (query) {
    return createMetadata({
      title: `Search guides for “${query}”`,
      description: `Search results for “${query}” in BackgroundReady employment verification and background check guides.`,
      path: "/blog",
      canonicalUrl: undefined,
      noIndex: true,
      image: BLOG_IMAGES.guidesHub.src,
      imageAlt: BLOG_IMAGES.guidesHub.alt,
    });
  }

  return createMetadata({
    title: "Guides",
    seoTitle: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    path: "/blog",
    image: BLOG_IMAGES.guidesHub.src,
    imageAlt: BLOG_IMAGES.guidesHub.alt,
  });
}

export default async function BlogIndexPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const posts = query ? searchBlogPosts(query) : getAllBlogPosts();
  const topics = getBlogTopicsWithCounts();
  const featuredPost =
    posts.find(
      (post) => post.slug === "how-to-freeze-your-work-number-step-by-step",
    ) ??
    posts.find((post) => post.featured) ??
    posts[0] ??
    null;
  const remainingPosts = featuredPost
    ? posts.filter((post) => post.slug !== featuredPost.slug)
    : posts;

  return (
    <>
      {!query ? (
        <BlogIndexJsonLd
          posts={getAllBlogPosts()}
          title={BLOG_TITLE}
          description={BLOG_DESCRIPTION}
          path="/blog"
        />
      ) : null}

      <PageHeader
        eyebrow="Guides"
        title="TWN freeze, Work Number reports, and what screening shows"
        description="Start with the questions people search most: how to freeze TWN, what TWN means, how to get a TWN report, and what a background check shows."
        align="split"
        image={{
          src: BLOG_IMAGES.guidesHub.src,
          alt: BLOG_IMAGES.guidesHub.alt,
          aspect: "wide",
        }}
      >
        <BlogSearchForm defaultQuery={query} />
      </PageHeader>

      <Section>
        <div className="space-y-14">
          <BlogTopicNav topics={topics} />

          {query ? (
            <section>
              <SectionHeading
                eyebrow="Search"
                title={`Results for “${query}”`}
                description={`${posts.length} guide${posts.length === 1 ? "" : "s"} matched your search.`}
              />
              {posts.length > 0 ? (
                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
              ) : (
                <p className="mt-8 text-slate-600">
                  No guides matched that search. Try a broader term such as
                  “TWN freeze,” “TWN report,” or “background check.”
                </p>
              )}
            </section>
          ) : (
            <>
              {featuredPost ? <FeaturedBlogPost post={featuredPost} /> : null}

              <LearningPaths />

              <section>
                <SectionHeading
                  eyebrow="Library"
                  title="All guides"
                  description="Browse every article, or use a topic to narrow the list."
                />
                {remainingPosts.length > 0 ? (
                  <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {remainingPosts.map((post) => (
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
                ) : posts.length === 0 ? (
                  <p className="mt-8 text-center text-slate-600">
                    No articles published yet.
                  </p>
                ) : null}
              </section>
            </>
          )}
        </div>
      </Section>

      <CTASection
        title="Prepare while you read"
        description="Download the free checklist and start organizing your work history today."
      />
    </>
  );
}
