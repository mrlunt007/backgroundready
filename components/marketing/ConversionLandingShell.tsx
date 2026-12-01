import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type ConversionLandingShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  media?: ReactNode;
  children: ReactNode;
  footerNote?: ReactNode;
};

/**
 * Reusable shell for future dedicated sales / lead-magnet landing pages.
 * Keeps branding consistent without shipping unfinished campaign pages.
 */
export function ConversionLandingShell({
  eyebrow,
  title,
  description,
  media,
  children,
  footerNote,
}: ConversionLandingShellProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-slate-100">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-900" />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(14,179,158,0.2),transparent_55%)]"
        aria-hidden
      />
      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div className="max-w-xl text-center lg:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-200">
              {eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {title}
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-slate-200 sm:text-lg lg:mx-0">
              {description}
            </p>
            {media ? <div className="mt-8 hidden lg:block">{media}</div> : null}
          </div>
          <div className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
            <div className="rounded-3xl border border-white/25 bg-white/90 p-6 shadow-2xl shadow-navy-950/30 backdrop-blur-xl sm:p-8">
              {children}
            </div>
            {footerNote ? (
              <div className="mt-4 text-center text-xs text-slate-300 lg:text-left">
                {footerNote}
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
