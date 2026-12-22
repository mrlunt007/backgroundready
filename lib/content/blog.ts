import { compileMdxBody } from "@/lib/content/compile-mdx";
import { extractFaqsFromMdx } from "@/lib/content/extract-faqs";
import { extractHeadings } from "@/lib/content/extract-headings";
import { injectBlogInlineCTA } from "@/lib/content/inject-blog-cta";
import { readingTimeFromText } from "@/lib/content/reading-time-display";
import {
  BLOG_TOPICS,
  formatBlogTagLabel,
  getBlogTopic,
  HOMEPAGE_GUIDE_SLUGS,
  type BlogTopic,
} from "@/lib/content/blog-topics";
import {
  isVisibleInProduction,
  listMdxFiles,
  parseFrontmatter,
  readMdxFile,
} from "@/lib/content/fs";
import { blogPostFrontmatterSchema } from "@/lib/content/schemas";
import type { BlogPost, BlogPostSummary, BlogPostWithContent } from "@/types/blog";

function slugFromFilename(filename: string): string {
  return filename.replace(/\.mdx?$/, "");
}

function countWords(source: string): number {
  return source
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`~\-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

function loadBlogPostMeta(filename: string): BlogPost | null {
  const { data, content } = readMdxFile("blog", filename);
  const parsed = parseFrontmatter(data, blogPostFrontmatterSchema);

  if (!isVisibleInProduction(parsed.draft)) return null;

  const slug = parsed.slug ?? slugFromFilename(filename);
  const extractedFaqs = extractFaqsFromMdx(content);

  return {
    title: parsed.title,
    slug,
    description: parsed.description,
    date: parsed.date,
    lastUpdated: parsed.lastUpdated,
    author: parsed.author,
    category: parsed.category,
    tags: parsed.tags,
    featured: parsed.featured,
    draft: parsed.draft,
    seoTitle: parsed.seoTitle,
    seoDescription: parsed.seoDescription,
    canonicalUrl: parsed.canonicalUrl,
    readingTime: parsed.readTime ?? readingTimeFromText(content),
    image: parsed.image,
    keyTakeaways: parsed.keyTakeaways,
    faqs: parsed.faqs.length > 0 ? parsed.faqs : extractedFaqs,
  };
}

export function getAllBlogPosts(): BlogPost[] {
  return listMdxFiles("blog")
    .map(loadBlogPostMeta)
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => {
      const aTime = new Date(a.lastUpdated ?? a.date).getTime();
      const bTime = new Date(b.lastUpdated ?? b.date).getTime();
      if (bTime !== aTime) return bTime - aTime;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((post) => post.slug === slug);
}

export function getHomepageGuidePosts(): BlogPost[] {
  return HOMEPAGE_GUIDE_SLUGS.map((slug) => getBlogPostBySlug(slug)).filter(
    (post): post is BlogPost => Boolean(post),
  );
}

export function getAllBlogTags(): string[] {
  const tags = new Set<string>();
  for (const post of getAllBlogPosts()) {
    for (const tag of post.tags) {
      tags.add(tag);
    }
  }
  return Array.from(tags).sort((a, b) =>
    formatBlogTagLabel(a).localeCompare(formatBlogTagLabel(b)),
  );
}

export type BlogTopicSummary = BlogTopic & {
  count: number;
};

export function getBlogTopicsWithCounts(): BlogTopicSummary[] {
  const counts = new Map<string, number>();
  for (const post of getAllBlogPosts()) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  const known = BLOG_TOPICS.filter((topic) => (counts.get(topic.slug) ?? 0) > 0).map(
    (topic) => ({
      ...topic,
      count: counts.get(topic.slug) ?? 0,
    }),
  );

  const extras = getAllBlogTags()
    .filter((tag) => !getBlogTopic(tag))
    .map((tag) => ({
      slug: tag,
      label: formatBlogTagLabel(tag),
      title: `${formatBlogTagLabel(tag)} guides`,
      description: `Articles tagged ${formatBlogTagLabel(tag)}.`,
      seoTitle: `${formatBlogTagLabel(tag)} Guides`,
      seoDescription: `BackgroundReady articles about ${formatBlogTagLabel(tag).toLowerCase()}.`,
      count: counts.get(tag) ?? 0,
    }));

  return [...known, ...extras];
}

export function getBlogPostsByTag(tag: string): BlogPost[] {
  return getAllBlogPosts().filter((post) => post.tags.includes(tag));
}

export function searchBlogPosts(query: string): BlogPost[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return getAllBlogPosts();

  return getAllBlogPosts().filter((post) => {
    const haystack = [
      post.title,
      post.description,
      post.category,
      post.seoTitle ?? "",
      post.seoDescription ?? "",
      ...post.tags,
      ...post.tags.map(formatBlogTagLabel),
      ...post.keyTakeaways,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(needle);
  });
}

export function getRelatedBlogPosts(slug: string, limit = 3): BlogPost[] {
  const current = getBlogPostBySlug(slug);
  if (!current) return [];

  const others = getAllBlogPosts().filter((post) => post.slug !== slug);
  const scored = others
    .map((post) => ({
      post,
      score: post.tags.filter((tag) => current.tags.includes(tag)).length,
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (
        new Date(b.post.lastUpdated ?? b.post.date).getTime() -
        new Date(a.post.lastUpdated ?? a.post.date).getTime()
      );
    });

  const related = scored.filter((item) => item.score > 0).map((item) => item.post);
  if (related.length >= limit) {
    return related.slice(0, limit);
  }

  const filler = others.filter((post) => !related.some((item) => item.slug === post.slug));
  return [...related, ...filler].slice(0, limit);
}

export function getAdjacentBlogPosts(slug: string): {
  previous: BlogPost | null;
  next: BlogPost | null;
} {
  const posts = [...getAllBlogPosts()].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: posts[index + 1] ?? null,
    next: posts[index - 1] ?? null,
  };
}

export async function getBlogPostWithContent(
  slug: string,
): Promise<BlogPostWithContent | undefined> {
  const filename = listMdxFiles("blog").find((file) => {
    const slugFromFile = slugFromFilename(file);
    const { data } = readMdxFile("blog", file);
    const parsed = parseFrontmatter(data, blogPostFrontmatterSchema);
    return (parsed.slug ?? slugFromFile) === slug;
  });

  if (!filename) return undefined;

  const { content: mdxSource } = readMdxFile("blog", filename);
  const post = loadBlogPostMeta(filename);
  if (!post) return undefined;

  const headings = extractHeadings(mdxSource);
  const content = await compileMdxBody(injectBlogInlineCTA(mdxSource));

  return {
    ...post,
    content,
    headings,
    tocHeadings: headings.filter((heading) => heading.level === 2),
    wordCount: countWords(mdxSource),
  };
}

export function getAllBlogSlugs(): string[] {
  return getAllBlogPosts().map((post) => post.slug);
}

export function toBlogPostSummary(post: BlogPost): BlogPostSummary {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    readingTime: post.readingTime,
    tags: post.tags,
    featured: post.featured,
    date: post.date,
    lastUpdated: post.lastUpdated,
    category: post.category,
    image: post.image,
  };
}

export type { BlogPostSummary };
