import type { MetadataRoute } from "next";
import { getAllBlogPosts, getBlogTopicsWithCounts } from "@/lib/content/blog";
import { getAllProducts } from "@/lib/content/products";
import { getAllServices } from "@/lib/content/services";
import { SITE_URL } from "@/lib/constants";

const staticRoutes = [
  "",
  "/blog",
  "/verification",
  "/approach",
  "/contact",
  "/checklist",
  "/about",
  "/products",
  "/services",
  "/privacy",
  // /thanks/* pages are noindex confirmation routes — omit from sitemap
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/blog" ? 0.85 : 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = getAllBlogPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.lastUpdated ?? post.date),
    changeFrequency: "monthly",
    priority: post.featured ? 0.9 : 0.8,
  }));

  const topicEntries: MetadataRoute.Sitemap = getBlogTopicsWithCounts().map(
    (topic) => ({
      url: `${SITE_URL}/blog/topic/${topic.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    }),
  );

  const serviceEntries: MetadataRoute.Sitemap = getAllServices().map(
    (service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: service.featured ? 0.85 : 0.75,
    }),
  );

  const productEntries: MetadataRoute.Sitemap = getAllProducts().map(
    (product) => ({
      url: `${SITE_URL}/products/${product.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: product.featured ? 0.8 : 0.7,
    }),
  );

  return [
    ...staticEntries,
    ...serviceEntries,
    ...productEntries,
    ...topicEntries,
    ...blogEntries,
  ];
}
