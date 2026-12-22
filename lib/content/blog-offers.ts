import { getServiceBySlug } from "@/lib/content/services";
import { serviceToPreviewItem, type PreviewItem } from "@/lib/content/preview";

/**
 * Maps blog posts to related paid services for soft end-of-article recommendations.
 * Does not alter article body content.
 */
const RELATED_SERVICES_BY_SLUG: Record<string, string[]> = {
  "what-is-the-work-number-twn": ["employment-data-freeze", "record-review"],
  "how-to-freeze-your-work-number-step-by-step": ["employment-data-freeze"],
  "how-to-explain-employment-gap-background-check": [
    "record-review",
    "mock-interview",
  ],
  "what-actually-shows-up-on-employment-background-check": ["record-review"],
  "how-to-get-your-work-number-report": ["record-review", "employment-data-freeze"],
  "how-to-dispute-a-background-check-error": ["record-review"],
  "how-to-prepare-for-employment-verification": ["record-review", "mock-interview"],
};

const RELATED_SERVICES_BY_TAG: Record<string, string[]> = {
  freeze: ["employment-data-freeze"],
  "work number": ["employment-data-freeze"],
  "the-work-number": ["employment-data-freeze"],
  "twn-freeze": ["employment-data-freeze"],
  twn: ["employment-data-freeze"],
  gap: ["record-review", "mock-interview"],
  "employment-gaps": ["record-review", "mock-interview"],
  interview: ["mock-interview"],
  verification: ["record-review"],
  "employment-verification": ["record-review", "employment-data-freeze"],
  "background-checks": ["record-review"],
  "screening-process": ["record-review"],
};

export function getRelatedServicesForBlogPost(options: {
  slug: string;
  tags?: string[];
  limit?: number;
}): PreviewItem[] {
  const limit = options.limit ?? 2;
  const slugs = new Set<string>();

  for (const slug of RELATED_SERVICES_BY_SLUG[options.slug] ?? []) {
    slugs.add(slug);
  }

  for (const tag of options.tags ?? []) {
    const key = tag.trim().toLowerCase();
    for (const slug of RELATED_SERVICES_BY_TAG[key] ?? []) {
      slugs.add(slug);
    }
  }

  return Array.from(slugs)
    .map((slug) => getServiceBySlug(slug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service))
    .slice(0, limit)
    .map(serviceToPreviewItem);
}
