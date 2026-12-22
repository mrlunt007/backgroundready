import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constants";
import type { BlogPostWithContent } from "@/types/blog";

type ArticleJsonLdProps = {
  post: BlogPostWithContent;
};

export function ArticleJsonLd({ post }: ArticleJsonLdProps) {
  const pageUrl = post.canonicalUrl ?? `${SITE_URL}/blog/${post.slug}`;
  const imageUrl = post.image
    ? post.image.src.startsWith("http")
      ? post.image.src
      : `${SITE_URL}${post.image.src}`
    : undefined;

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription ?? post.description,
    datePublished: post.date,
    dateModified: post.lastUpdated ?? post.date,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    wordCount: post.wordCount,
    articleSection: post.category,
    ...(imageUrl ? { image: [imageUrl] } : {}),
    author: post.author
      ? {
          "@type": "Person",
          name: post.author.name,
          ...(post.author.title ? { jobTitle: post.author.title } : {}),
        }
      : {
          "@type": "Organization",
          name: SITE_NAME,
          email: CONTACT_EMAIL,
        },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      email: CONTACT_EMAIL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    keywords: post.tags.join(", "),
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guides",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: pageUrl,
      },
    ],
  };

  const faqPage =
    post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      {faqPage ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
        />
      ) : null}
    </>
  );
}
