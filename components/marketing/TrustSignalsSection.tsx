import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const signals = [
  {
    title: "Confidential by default",
    description:
      "Your situation stays private. We treat inquiries and service work as confidential.",
  },
  {
    title: "Clear response times",
    description:
      "We typically reply within two business days so you know what to expect after you reach out.",
  },
  {
    title: "Transparent pricing",
    description:
      "Service and product pages list prices up front—no invented urgency or hidden fees.",
  },
  {
    title: "Privacy-respecting email",
    description:
      "Checklist delivery does not subscribe you to marketing. Newsletter tips require a separate opt-in.",
  },
];

export function TrustSignalsSection() {
  return (
    <Section id="trust">
      <SectionHeading
        eyebrow="Why choose BackgroundReady"
        title="Built for trust, not pressure"
        description="Straightforward expectations for anyone considering BackgroundReady services or resources."
        align="center"
        className="mx-auto"
      />
      <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2">
        {signals.map((signal) => (
          <article
            key={signal.title}
            className="rounded-2xl border border-slate-200/90 bg-surface-off-white p-6"
          >
            <h3 className="text-lg font-semibold text-navy-900">{signal.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {signal.description}
            </p>
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-slate-500">
        Read our{" "}
        <Link
          href="/privacy"
          className="font-semibold text-brand-700 hover:text-brand-800"
        >
          Privacy Policy
        </Link>{" "}
        or{" "}
        <Link
          href="/approach"
          className="font-semibold text-brand-700 hover:text-brand-800"
        >
          Approach
        </Link>
        .
      </p>
    </Section>
  );
}
