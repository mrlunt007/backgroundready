"use client";

import { Button } from "@/components/ui/Button";
import { AnalyticsEvents, trackEvent } from "@/lib/analytics";

type ConversionCtaProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "outline" | "ghost";
  eventName?: string;
  eventProps?: Record<string, string | number | boolean | undefined | null>;
  offerKind?: "service" | "product" | "checklist" | "contact" | "other";
  offerSlug?: string;
};

/** Button/link that records a privacy-safe conversion click before navigating. */
export function ConversionCta({
  href,
  children,
  className,
  size,
  variant,
  eventName,
  eventProps,
  offerKind = "other",
  offerSlug,
}: ConversionCtaProps) {
  const resolvedEvent =
    eventName ??
    (offerKind === "service"
      ? AnalyticsEvents.serviceCtaClick
      : offerKind === "product"
        ? AnalyticsEvents.productCtaClick
        : "cta_click");

  return (
    <Button
      href={href}
      className={className}
      size={size}
      variant={variant}
      onClick={() => {
        trackEvent(resolvedEvent, {
          offer_kind: offerKind,
          offer_slug: offerSlug,
          href,
          ...eventProps,
        });
      }}
    >
      {children}
    </Button>
  );
}
