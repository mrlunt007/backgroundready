"use client";

import { useEffect } from "react";
import { AnalyticsEvents, trackEvent } from "@/lib/analytics";

type ThankYouTrackerProps = {
  page: "checklist" | "contact";
  kind?: string;
  slug?: string;
};

export function ThankYouTracker({ page, kind, slug }: ThankYouTrackerProps) {
  useEffect(() => {
    trackEvent(AnalyticsEvents.thankYouView, {
      page,
      inquiry_kind: kind,
      inquiry_slug: slug,
    });
  }, [page, kind, slug]);

  return null;
}
