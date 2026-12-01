import { track } from "@vercel/analytics";

type EventProps = Record<string, string | number | boolean | undefined | null>;

function cleanProps(props?: EventProps): Record<string, string | number | boolean> {
  if (!props) return {};
  const cleaned: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === "") continue;
    cleaned[key] = value;
  }
  return cleaned;
}

/** Privacy-conscious conversion events (no emails or message bodies). */
export function trackEvent(name: string, props?: EventProps): void {
  try {
    track(name, cleanProps(props));
  } catch {
    // Analytics must never break conversion flows.
  }
}

export const AnalyticsEvents = {
  checklistSubmit: "checklist_submit",
  newsletterSubmit: "newsletter_submit",
  contactSubmit: "contact_submit",
  serviceCtaClick: "service_cta_click",
  productCtaClick: "product_cta_click",
  thankYouView: "thank_you_view",
} as const;
