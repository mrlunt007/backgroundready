import { z } from "zod";

const authorSchema = z.object({
  name: z.string(),
  title: z.string().optional(),
});

const processStepSchema = z.object({
  title: z.string(),
  description: z.string(),
});

const pricingTierSchema = z.object({
  name: z.string(),
  price: z.string(),
  description: z.string(),
  features: z.array(z.string()).default([]),
});

const blogFaqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const blogImageSchema = z.object({
  src: z.string(),
  alt: z.string(),
});

const blogPostFrontmatterInputSchema = z.object({
  title: z.string(),
  slug: z.string().optional(),
  description: z.string(),
  date: z.string().optional(),
  publishedAt: z.string().optional(),
  lastUpdated: z.string().optional(),
  updatedAt: z.string().optional(),
  readTime: z.string().optional(),
  author: authorSchema.optional(),
  category: z.string().default("General"),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  canonicalUrl: z.string().url().optional(),
  image: z.union([z.string(), blogImageSchema]).optional(),
  imageAlt: z.string().optional(),
  keyTakeaways: z.array(z.string()).default([]),
  faqs: z.array(blogFaqSchema).default([]),
});

export const blogPostFrontmatterSchema = blogPostFrontmatterInputSchema.transform(
  (data) => {
    const date = data.date ?? data.publishedAt;
    if (!date) {
      throw new Error("Blog post requires a date or publishedAt field");
    }

    const image =
      typeof data.image === "string"
        ? { src: data.image, alt: data.imageAlt ?? data.title }
        : data.image;

    return {
      title: data.title,
      slug: data.slug,
      description: data.description,
      date,
      lastUpdated: data.lastUpdated ?? data.updatedAt,
      readTime: data.readTime,
      author: data.author,
      category: data.category,
      tags: data.tags,
      featured: data.featured,
      draft: data.draft,
      seoTitle: data.seoTitle,
      seoDescription: data.seoDescription,
      canonicalUrl: data.canonicalUrl,
      image,
      keyTakeaways: data.keyTakeaways,
      faqs: data.faqs,
    };
  },
);

export const productFrontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  shortDescription: z.string(),
  description: z.string(),
  priceDisplay: z.string(),
  gumroadUrl: z.string().url(),
  features: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  sortOrder: z.number().default(0),
  category: z.string().default("Guides"),
  draft: z.boolean().default(false),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export const serviceFrontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  summary: z.string(),
  description: z.string(),
  ctaLabel: z.string().default("Get started"),
  ctaUrl: z.string().default("/contact"),
  category: z.string().default("Services"),
  deliverables: z.array(z.string()).default([]),
  idealFor: z.array(z.string()).default([]),
  pricing: z.array(pricingTierSchema).default([]),
  processSteps: z.array(processStepSchema).default([]),
  faqs: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    )
    .default([]),
  featured: z.boolean().default(false),
  sortOrder: z.number().default(0),
  draft: z.boolean().default(false),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});
