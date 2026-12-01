/**
 * Contact / inquiry helpers for intent-based conversion paths.
 * Keeps Formspree as the booking channel while preparing for future checkout.
 */

export type InquiryKind = "service" | "product" | "general";

export type InquiryTopicOption = {
  kind: InquiryKind;
  slug: string;
  label: string;
  value: string;
};

export function serviceInquiryValue(slug: string): string {
  return `service:${slug}`;
}

export function productInquiryValue(slug: string): string {
  return `product:${slug}`;
}

export function parseInquiryValue(
  value: string | null | undefined,
): { kind: InquiryKind; slug: string } | null {
  if (!value) return null;
  if (value === "general") return { kind: "general", slug: "general" };
  if (value.startsWith("service:")) {
    return { kind: "service", slug: value.slice("service:".length) };
  }
  if (value.startsWith("product:")) {
    return { kind: "product", slug: value.slice("product:".length) };
  }
  return null;
}

type ContactInquiryParams = {
  service?: string;
  product?: string;
  topic?: string;
};

/** Build a /contact URL that preselects a service or product inquiry. */
export function contactInquiryHref(params: ContactInquiryParams = {}): string {
  const search = new URLSearchParams();
  if (params.service) search.set("service", params.service);
  if (params.product) search.set("product", params.product);
  if (params.topic) search.set("topic", params.topic);
  const qs = search.toString();
  return qs ? `/contact?${qs}` : "/contact";
}

export function messageStubForInquiry(options: {
  kind: InquiryKind;
  title: string;
}): string {
  if (options.kind === "service") {
    return `I'm interested in ${options.title}. `;
  }
  if (options.kind === "product") {
    return `I'd like to order ${options.title}. `;
  }
  return "";
}

/** Future checkout placeholder — not wired to a payment provider yet. */
export type PurchaseIntent = {
  kind: "service" | "product";
  slug: string;
  mode: "inquiry" | "checkout";
};

export function purchaseIntentHref(intent: PurchaseIntent): string {
  if (intent.mode === "checkout") {
    // Reserved for a future payment provider.
    return contactInquiryHref(
      intent.kind === "service"
        ? { service: intent.slug }
        : { product: intent.slug },
    );
  }
  return contactInquiryHref(
    intent.kind === "service"
      ? { service: intent.slug }
      : { product: intent.slug },
  );
}
