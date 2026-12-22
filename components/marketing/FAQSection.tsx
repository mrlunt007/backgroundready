import Link from "next/link";
import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type FaqItem = {
  question: string;
  answer: ReactNode;
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does TWN mean?",
    answer: (
      <>
        TWN means The Work Number, Equifax&apos;s employment and income
        verification database. Read{" "}
        <Link
          href="/blog/what-is-the-work-number-twn"
          className="font-semibold text-brand-700 hover:text-brand-800"
        >
          what TWN means
        </Link>
        .
      </>
    ),
  },
  {
    question: "What is a TWN freeze?",
    answer: (
      <>
        A TWN freeze limits third-party access to your Work Number data. It does
        not delete the file. Follow the{" "}
        <Link
          href="/blog/how-to-freeze-your-work-number-step-by-step"
          className="font-semibold text-brand-700 hover:text-brand-800"
        >
          TWN freeze guide
        </Link>{" "}
        for the official steps.
      </>
    ),
  },
  {
    question: "How do I get my TWN report?",
    answer: (
      <>
        Request your free Employment Data Report from The Work Number&apos;s
        official employee portal. The steps are in{" "}
        <Link
          href="/blog/how-to-get-your-work-number-report"
          className="font-semibold text-brand-700 hover:text-brand-800"
        >
          how to get your TWN report
        </Link>
        .
      </>
    ),
  },
  {
    question: "Is BackgroundReady legal advice?",
    answer:
      "No. We provide educational resources and preparation tools. For legal questions about your specific record, consult a qualified attorney or advisor in your jurisdiction.",
  },
  {
    question: "When should I start preparing?",
    answer:
      "As early as possible—ideally while you're applying or as soon as you receive an offer contingent on screening. Having your timeline and references ready reduces delays.",
  },
  {
    question: "Will this help if I have a criminal record?",
    answer:
      "Our content focuses on general readiness and transparency. Laws and employer policies vary widely; we encourage you to understand your rights and seek professional guidance when needed.",
  },
  {
    question: "Do you verify employment or provide references?",
    answer:
      "We help you prepare and organize your real work history. We do not act as a substitute employer, invent verification, or provide references for roles you did not hold.",
  },
  {
    question: "Are products and services available now?",
    answer: (
      <>
        Yes. Visit the{" "}
        <Link href="/products" className="font-semibold text-brand-700 hover:text-brand-800">
          Products
        </Link>{" "}
        and{" "}
        <Link href="/services" className="font-semibold text-brand-700 hover:text-brand-800">
          Services
        </Link>{" "}
        pages, or{" "}
        <Link href="/contact" className="font-semibold text-brand-700 hover:text-brand-800">
          contact us
        </Link>
        . We respond within two business days. The free checklist is available
        from the{" "}
        <Link href="/checklist" className="font-semibold text-brand-700 hover:text-brand-800">
          checklist page
        </Link>
        .
      </>
    ),
  },
  {
    question: "How is my email used for the checklist?",
    answer:
      "We use it to email your checklist PDF. Newsletter tips are optional and require a separate opt-in plus confirmation. You can unsubscribe anytime. We never share your data.",
  },
];

export function FAQSection() {
  return (
    <Section id="faq" variant="muted">
      <SectionHeading
        eyebrow="FAQ"
        title="Common questions"
        description="Straight answers about what we offer and how to use it."
        align="center"
        className="mx-auto"
      />
      <div className="mx-auto mt-12 max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        {FAQ_ITEMS.map((item, index) => (
          <details
            key={item.question}
            className="group px-6 py-5"
            {...(index === 0 ? { open: true } : {})}
          >
            <summary
              className={cn(
                "cursor-pointer list-none text-base font-semibold text-navy-900",
                "flex items-center justify-between gap-4",
                "[&::-webkit-details-marker]:hidden",
              )}
            >
              {item.question}
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-colors group-open:bg-brand-50 group-open:text-brand-700"
                aria-hidden
              >
                <svg
                  className="h-4 w-4 transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </span>
            </summary>
            <div className="mt-4 text-sm leading-relaxed text-slate-600">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
