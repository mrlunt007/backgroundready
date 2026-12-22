import Image from "next/image";
import Link from "next/link";
import { formatBlogDate } from "@/lib/content/blog-dates";
import { formatBlogTagLabel, getBlogTopicHref } from "@/lib/content/blog-topics";
import type { BlogPost } from "@/types/blog";

type FeaturedBlogPostProps = {
  post: BlogPost;
};

export function FeaturedBlogPost({ post }: FeaturedBlogPostProps) {
  const primaryTag = post.tags[0];

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/5">
      <div className="grid lg:grid-cols-2">
        {post.image ? (
          <Link href={`/blog/${post.slug}`} className="relative min-h-[240px] bg-slate-100">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </Link>
        ) : (
          <div className="bg-gradient-to-br from-[var(--brand-subtle)] to-slate-50" />
        )}

        <div className="flex flex-col justify-center p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-primary)]">
            Featured guide
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {primaryTag ? (
              <Link
                href={getBlogTopicHref(primaryTag)}
                className="inline-flex rounded-full bg-[var(--brand-subtle)] px-2.5 py-0.5 text-xs font-semibold text-[var(--brand-primary-dark)] hover:bg-[var(--brand-muted)]"
              >
                {formatBlogTagLabel(primaryTag)}
              </Link>
            ) : null}
            <span className="text-xs font-medium text-slate-500">{post.readingTime}</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-navy-900">
            <Link href={`/blog/${post.slug}`} className="hover:text-[var(--brand-primary-dark)]">
              {post.title}
            </Link>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {post.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
            <time dateTime={post.lastUpdated ?? post.date}>
              Updated {formatBlogDate(post.lastUpdated ?? post.date)}
            </time>
            <Link
              href={`/blog/${post.slug}`}
              className="font-semibold text-[var(--brand-primary)] hover:text-[var(--brand-primary-hover)]"
            >
              Read the guide →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
