import Image from "next/image";
import Link from "next/link";
import { formatBlogDate } from "@/lib/content/blog-dates";
import { formatBlogTagLabel } from "@/lib/content/blog-topics";
import { cn } from "@/lib/utils";

type BlogCardProps = {
  title: string;
  description: string;
  readingTime: string;
  tag?: string;
  featured?: boolean;
  href: string;
  linkLabel?: string;
  date?: string;
  image?: {
    src: string;
    alt: string;
  };
};

export function BlogCard({
  title,
  description,
  readingTime,
  tag,
  featured = false,
  href,
  linkLabel = "Read article",
  date,
  image,
}: BlogCardProps) {
  const tagLabel = tag ? formatBlogTagLabel(tag) : null;

  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/5 transition-all duration-200",
        "hover:-translate-y-1 hover:border-[var(--brand-primary)] hover:shadow-lg hover:shadow-slate-900/10",
        featured && "ring-1 ring-[var(--brand-border)]",
      )}
    >
      {image ? (
        <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          {tagLabel ? (
            <span className="inline-flex rounded-full bg-[var(--brand-subtle)] px-2.5 py-0.5 text-xs font-semibold text-[var(--brand-primary-dark)]">
              {tagLabel}
            </span>
          ) : featured ? (
            <span className="inline-flex rounded-full bg-[var(--brand-subtle)] px-2.5 py-0.5 text-xs font-semibold text-[var(--brand-primary-dark)]">
              Featured
            </span>
          ) : (
            <span />
          )}
          <span className="text-xs font-medium text-slate-500">{readingTime}</span>
        </div>

        <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-navy-900 transition-colors group-hover:text-[var(--brand-primary-dark)]">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {description}
        </p>

        <div className="mt-6 flex items-center justify-between gap-3">
          <span className="inline-flex items-center text-sm font-semibold text-[var(--brand-primary)] transition-colors group-hover:text-[var(--brand-primary-hover)]">
            {linkLabel}
            <span aria-hidden className="ml-1 transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </span>
          {date ? (
            <time dateTime={date} className="text-xs text-slate-500">
              {formatBlogDate(date)}
            </time>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
