import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    step: "01",
    title: "Choose the right help",
    description:
      "Start with a service, a self-serve product, or the free checklist. You can see prices and deliverables before you reach out.",
  },
  {
    step: "02",
    title: "Share your real timeline",
    description:
      "Tell us about your roles, dates, gaps, and concerns. We work from accurate history—not a rewritten version of your career.",
  },
  {
    step: "03",
    title: "Get a clear next step",
    description:
      "Leave with organized records, privacy steps, or interview language that matches what verifiers and employers will see.",
  },
];

export function HowItWorksSection() {
  return (
    <Section
      id="how-it-works"
      className="border-y border-slate-100 bg-surface-off-white"
    >
      <SectionHeading
        eyebrow="How it works"
        title="A straightforward path from question to prepared"
        description="You should be able to understand the process, the price, and the outcome without scheduling a call just to learn the basics."
        align="center"
        className="mx-auto"
      />
      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {steps.map((item) => (
          <div key={item.step} className="text-center md:text-left">
            <span className="font-serif text-5xl font-semibold text-[var(--brand-primary)]">
              {item.step}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-navy-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
