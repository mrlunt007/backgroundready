import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const audiences = [
  {
    title: "Job seekers and career changers",
    description:
      "You need your dates, titles, and explanations to stay consistent while you apply and interview.",
  },
  {
    title: "Contractors and freelancers",
    description:
      "Agency and contract work often verifies through a different company than the client on your resume.",
  },
  {
    title: "People with gaps or complex histories",
    description:
      "Layoffs, caregiving, and overlapping roles are common. Screening goes more smoothly when the record is organized.",
  },
  {
    title: "Privacy-conscious professionals",
    description:
      "You want to know what employment databases hold, when a freeze is useful, and how to correct inaccurate records.",
  },
];

export function AudienceSection() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Who we help"
        title="Built for professionals with real, sometimes complicated, work histories"
        description="BackgroundReady is for people who want legitimate help preparing for employment verification and career moves."
        align="center"
        className="mx-auto"
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {audiences.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-200/90 bg-white p-6"
          >
            <h3 className="text-lg font-semibold text-navy-900">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
