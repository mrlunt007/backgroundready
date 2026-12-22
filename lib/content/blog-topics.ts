export type BlogTopic = {
  slug: string;
  label: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
};

export const BLOG_TOPICS: BlogTopic[] = [
  {
    slug: "twn-freeze",
    label: "TWN freeze",
    title: "TWN freeze guides",
    description:
      "What a TWN freeze is, how to freeze The Work Number, and when to lift it for a job, loan, or rental check.",
    seoTitle: "TWN Freeze Guides",
    seoDescription:
      "Learn what a TWN freeze is and how to freeze The Work Number. Step-by-step freeze help, documents, and what to expect after you submit.",
  },
  {
    slug: "the-work-number",
    label: "The Work Number",
    title: "TWN and The Work Number guides",
    description:
      "What TWN means, what Equifax may store about your jobs and pay, how to get your TWN report, and when a freeze is useful.",
    seoTitle: "What Is TWN? The Work Number Guides",
    seoDescription:
      "Guides to TWN, The Work Number: what it means, how to get your free TWN report, and how to freeze or review the file.",
  },
  {
    slug: "background-checks",
    label: "Background checks",
    title: "Background check guides",
    description:
      "What employers actually review, what usually does not show up, and how to prepare before screening starts.",
    seoTitle: "Background Check Guides",
    seoDescription:
      "Practical guides on employment background checks: what shows up, how screening works, and how to prepare with accurate records.",
  },
  {
    slug: "employment-verification",
    label: "Employment verification",
    title: "Employment verification guides",
    description:
      "How work history is confirmed, which documents help, and how to keep dates and titles consistent.",
    seoTitle: "Employment Verification Guides",
    seoDescription:
      "Learn how employment verification works, what screeners confirm, and how to prepare your work history before a background check.",
  },
  {
    slug: "employment-gaps",
    label: "Employment gaps",
    title: "Employment gap guides",
    description:
      "What a gap actually looks like during verification, and how to explain time between jobs without stretching dates.",
    seoTitle: "Employment Gap Guides",
    seoDescription:
      "Learn how employment gaps appear on background checks and how to explain time between jobs honestly and calmly.",
  },
  {
    slug: "screening-process",
    label: "Screening process",
    title: "Screening process guides",
    description:
      "How background screening is ordered, scoped, and completed after an offer or during hiring.",
    seoTitle: "Background Screening Process Guides",
    seoDescription:
      "Understand the employment screening process, including consent, verification, and what happens if a report needs a closer look.",
  },
];

const TOPIC_BY_SLUG = new Map(BLOG_TOPICS.map((topic) => [topic.slug, topic]));

export function getBlogTopic(slug: string): BlogTopic | undefined {
  return TOPIC_BY_SLUG.get(slug);
}

export function formatBlogTagLabel(tag: string): string {
  const topic = getBlogTopic(tag);
  if (topic) return topic.label;

  return tag
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getBlogTopicHref(tag: string): string {
  return `/blog/topic/${tag}`;
}

export type LearningPath = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  slugs: string[];
};

export const HOMEPAGE_GUIDE_SLUGS = [
  "how-to-freeze-your-work-number-step-by-step",
  "what-is-the-work-number-twn",
  "how-to-get-your-work-number-report",
] as const;

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: "work-number",
    eyebrow: "Start here",
    title: "TWN, reports, and freezing",
    description:
      "Learn what TWN means, pull your Work Number report, and follow the TWN freeze steps if you want to restrict access.",
    slugs: [
      "what-is-the-work-number-twn",
      "how-to-get-your-work-number-report",
      "how-to-freeze-your-work-number-step-by-step",
    ],
  },
  {
    id: "freeze",
    eyebrow: "Most searched",
    title: "How to freeze TWN",
    description:
      "If you already know you want a freeze, start with the report, then use the freeze walkthrough and keep your PIN.",
    slugs: [
      "how-to-get-your-work-number-report",
      "how-to-freeze-your-work-number-step-by-step",
      "what-is-the-work-number-twn",
    ],
  },
  {
    id: "first-check",
    eyebrow: "Background checks",
    title: "What a background check shows",
    description:
      "See what screening usually covers, then prepare your records and decide how TWN data fits into that check.",
    slugs: [
      "what-actually-shows-up-on-employment-background-check",
      "how-to-prepare-for-employment-verification",
      "how-to-get-your-work-number-report",
    ],
  },
];
