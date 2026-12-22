import type { ContentHeading } from "@/lib/content/extract-headings";

export type BlogAuthor = {
  name: string;
  title?: string;
};

export type BlogFaq = {
  question: string;
  answer: string;
};

export type BlogPostImage = {
  src: string;
  alt: string;
};

export type BlogPost = {
  title: string;
  slug: string;
  description: string;
  date: string;
  lastUpdated?: string;
  author?: BlogAuthor;
  category: string;
  tags: string[];
  featured: boolean;
  draft: boolean;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  readingTime: string;
  image?: BlogPostImage;
  keyTakeaways: string[];
  faqs: BlogFaq[];
};

export type BlogPostWithContent = BlogPost & {
  content: React.ReactNode;
  headings: ContentHeading[];
  tocHeadings: ContentHeading[];
  wordCount: number;
};

export type BlogPostSummary = Pick<
  BlogPost,
  | "slug"
  | "title"
  | "description"
  | "readingTime"
  | "tags"
  | "featured"
  | "date"
  | "lastUpdated"
  | "category"
  | "image"
>;
