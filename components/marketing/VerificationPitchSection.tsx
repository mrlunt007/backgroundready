import { Button } from "@/components/ui/Button";
import { CTAWithTrust } from "@/components/ui/CTAWithTrust";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICE_CATEGORIES } from "@/lib/content/service-categories";
import { TRUST_COPY } from "@/lib/trust-copy";

export function VerificationPitchSection() {
  return (
    <Section>
      <SectionHeading
        eyebrow="What we do"
        title="Professional help for verification, privacy, and screening prep"
        description="Choose the support that matches your situation. Every service is built around truthful records, authorized communication, and a process you can understand before you book."
        align="center"
        className="mx-auto"
      />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {SERVICE_CATEGORIES.map((item) => (
          <article
            key={item.id}
            className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-surface-off-white p-6"
          >
            <h3 className="text-lg font-semibold text-navy-900">{item.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
              {item.description}
            </p>
            <Button href={item.href} variant="outline" className="mt-6 self-start">
              View service
            </Button>
          </article>
        ))}
      </div>
      <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
        <CTAWithTrust trust={TRUST_COPY.service} trustAlign="center">
          <Button href="/services" size="lg">
            See all services
          </Button>
        </CTAWithTrust>
        <Button href="/verification" variant="outline" size="lg">
          How verification works
        </Button>
      </div>
    </Section>
  );
}
