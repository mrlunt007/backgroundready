import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

type CreateMetadataOptions = {
  title: string;
  description: string;
  path: string;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
};

export function createMetadata({
  title,
  description,
  path,
  seoTitle,
  seoDescription,
  canonicalUrl,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
  image,
  imageAlt,
  noIndex = false,
}: CreateMetadataOptions): Metadata {
  const resolvedTitle = seoTitle ?? title;
  const resolvedDescription = seoDescription ?? description;
  const url = canonicalUrl ?? `${SITE_URL}${path}`;
  const ogImage = image
    ? [
        {
          url: image.startsWith("http") ? image : `${SITE_URL}${image}`,
          alt: imageAlt ?? resolvedTitle,
        },
      ]
    : undefined;

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical: url,
      types: {
        "application/rss+xml": `${SITE_URL}/blog/rss.xml`,
      },
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: `${resolvedTitle} | ${SITE_NAME}`,
      description: resolvedDescription,
      url,
      siteName: SITE_NAME,
      type,
      locale: "en_US",
      ...(ogImage ? { images: ogImage } : {}),
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors,
            tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${resolvedTitle} | ${SITE_NAME}`,
      description: resolvedDescription,
      ...(ogImage ? { images: ogImage.map((item) => item.url) } : {}),
    },
  };
}
