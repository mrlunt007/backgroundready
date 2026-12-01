import { Button } from "@/components/ui/Button";
import { CTAWithTrust } from "@/components/ui/CTAWithTrust";
import { contactInquiryHref } from "@/lib/leads/inquiry";
import { TRUST_COPY } from "@/lib/trust-copy";

type BlogServiceCTAProps = {
  serviceSlug: string;
  eyebrow?: string;
  title: string;
  description: string;
  ctaLabel?: string;
};

/** Soft, contextual paid-service CTA for blog articles. */
export function BlogServiceCTA({
  serviceSlug,
  eyebrow = "Personalized help",
  title,
  description,
  ctaLabel = "Request this service",
}: BlogServiceCTAProps) {
  return (
    <aside
      className="not-prose my-10 rounded-2xl border border-brand-200/70 bg-gradient-to-br from-brand-50/70 to-white px-6 py-6 sm:px-8"
      aria-label="Related service offer"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
        {eyebrow}
      </p>
      <h3 className="mt-2 font-serif text-xl font-semibold text-navy-900 sm:text-2xl">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
      <CTAWithTrust trust={TRUST_COPY.service} className="mt-5">
        <Button href={contactInquiryHref({ service: serviceSlug })} size="md">
          {ctaLabel}
        </Button>
      </CTAWithTrust>
    </aside>
  );
}
