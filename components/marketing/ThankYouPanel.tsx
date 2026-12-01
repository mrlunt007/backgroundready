import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type ThankYouAction = {
  href: string;
  label: string;
  variant?: "primary" | "outline" | "ghost" | "secondary";
};

type ThankYouPanelProps = {
  eyebrow: string;
  title: string;
  description: string;
  notes?: string[];
  primaryAction: ThankYouAction;
  secondaryAction?: ThankYouAction;
};

export function ThankYouPanel({
  eyebrow,
  title,
  description,
  notes = [],
  primaryAction,
  secondaryAction,
}: ThankYouPanelProps) {
  return (
    <section className="border-b border-slate-100 bg-gradient-to-b from-brand-50/50 via-white to-white">
      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-xl text-center">
          <div
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-800"
            aria-hidden
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.25}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-navy-900 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{description}</p>
          {notes.length > 0 ? (
            <ul className="mx-auto mt-6 max-w-md space-y-2 text-left text-sm text-slate-600">
              {notes.map((note) => (
                <li key={note} className="flex gap-2">
                  <span className="text-brand-600" aria-hidden>
                    ✓
                  </span>
                  {note}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={primaryAction.href} size="lg">
              {primaryAction.label}
            </Button>
            {secondaryAction ? (
              <Button
                href={secondaryAction.href}
                variant={secondaryAction.variant ?? "outline"}
                size="lg"
              >
                {secondaryAction.label}
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
