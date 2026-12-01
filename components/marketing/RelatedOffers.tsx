import { PreviewCard } from "@/components/ui/PreviewCard";
import { Section } from "@/components/ui/Section";
import type { PreviewItem } from "@/lib/content/preview";

type RelatedOffersProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  items: PreviewItem[];
  basePath: "/services" | "/products";
  linkLabel?: string;
};

export function RelatedOffers({
  eyebrow = "Also consider",
  title,
  description,
  items,
  basePath,
  linkLabel = "Learn more",
}: RelatedOffersProps) {
  if (items.length === 0) return null;

  return (
    <Section variant="muted">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">
          {eyebrow}
        </p>
        <h2 className="mt-2 font-serif text-2xl font-semibold text-navy-900">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            {description}
          </p>
        ) : null}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <PreviewCard
              key={item.slug}
              item={item}
              href={`${basePath}/${item.slug}`}
              linkLabel={linkLabel}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
