"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ResendChecklistForm } from "@/components/marketing/ResendChecklistForm";
import {
  dismissChecklistPopup,
  hasChecklistRequested,
  isChecklistPopupDismissed,
} from "@/lib/leads/storage";

const EXCLUDED_PATHS = new Set([
  "/checklist",
  "/contact",
  "/thanks/checklist",
  "/thanks/contact",
]);

function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function isExcludedPath(pathname: string): boolean {
  return EXCLUDED_PATHS.has(normalizePath(pathname));
}

export function ChecklistPopup() {
  const pathname = usePathname();
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const close = useCallback(() => {
    dismissChecklistPopup(7);
    setOpen(false);
  }, []);

  useEffect(() => {
    if (
      isExcludedPath(pathname) ||
      hasChecklistRequested() ||
      isChecklistPopupDismissed()
    ) {
      setEnabled(false);
      setOpen(false);
      return;
    }

    setEnabled(true);

    let triggered = false;
    const trigger = () => {
      if (triggered) return;
      triggered = true;
      setOpen(true);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      if (window.scrollY / scrollable >= 0.5) trigger();
    };

    // Show after ~8 seconds, or earlier if the visitor scrolls halfway.
    const timer = window.setTimeout(trigger, 8_000);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  // Hard-block the page while the modal is open.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarGap =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarGap > 0) {
      document.body.style.paddingRight = `${scrollbarGap}px`;
    }

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  if (!enabled || !open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      {/* Non-clickable blocker — visitor must explicitly exit */}
      <div
        className="absolute inset-0 bg-navy-950/75 backdrop-blur-[3px]"
        aria-hidden
      />

      <div className="relative z-10 flex max-h-[min(92vh,40rem)] w-full max-w-md flex-col overflow-y-auto rounded-3xl border border-white/40 bg-white p-5 shadow-2xl shadow-slate-900/40 sm:p-6">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          className="absolute right-3 top-3 rounded-xl p-2.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-navy-900"
          aria-label="Close and continue to site"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </button>

        <p className="pr-10 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
          Free checklist + tips
        </p>
        <h2
          id={titleId}
          className="mt-2 font-serif text-2xl font-semibold text-navy-900"
        >
          Ready for Your Next Background Check?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Enter your email for the free checklist. Optionally opt in for
          occasional background check tips too.
        </p>

        <div className="mt-5">
          <ResendChecklistForm
            compact
            source="popup"
            submitLabel="Get My Free Checklist"
            onSuccess={close}
          />
        </div>

        <button
          type="button"
          onClick={close}
          className="mt-4 w-full rounded-xl py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-navy-900"
        >
          No thanks — continue to site
        </button>
      </div>
    </div>
  );
}
