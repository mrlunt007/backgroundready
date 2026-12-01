"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PRIMARY_CTA } from "@/lib/constants";
import { hasChecklistRequested } from "@/lib/leads/storage";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 600;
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

export function StickyChecklistBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const path = normalizePath(pathname);
    if (EXCLUDED_PATHS.has(path) || hasChecklistRequested()) {
      setEnabled(false);
      setVisible(false);
      return;
    }

    setEnabled(true);

    const onScroll = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (!enabled) return null;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 ease-out",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      role="complementary"
      aria-label="Checklist reminder"
    >
      <div className="border-t border-slate-200/80 bg-white/95 shadow-[0_-4px_24px_rgba(15,23,42,0.08)] backdrop-blur-md">
        <Container className="py-3 sm:py-3.5">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <p className="text-center text-sm font-medium text-navy-900 sm:text-left">
              Ready to prepare? Get the free background check checklist.
            </p>
            <Button href={PRIMARY_CTA.href} size="sm" className="w-full shrink-0 sm:w-auto">
              {PRIMARY_CTA.label}
            </Button>
          </div>
        </Container>
      </div>
    </div>
  );
}
