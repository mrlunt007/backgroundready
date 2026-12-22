import Link from "next/link";
import type { BlogTopicSummary } from "@/lib/content/blog";
import { cn } from "@/lib/utils";

type BlogTopicNavProps = {
  topics: BlogTopicSummary[];
  activeSlug?: string | null;
};

export function BlogTopicNav({ topics, activeSlug = null }: BlogTopicNavProps) {
  if (topics.length === 0) return null;

  return (
    <nav aria-label="Guide topics" className="flex flex-wrap gap-2">
      <Link
        href="/blog"
        className={cn(
          "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
          activeSlug === null
            ? "bg-[var(--brand-primary)] text-white"
            : "bg-slate-100 text-slate-600 hover:bg-slate-200",
        )}
      >
        All topics
      </Link>
      {topics.map((topic) => (
        <Link
          key={topic.slug}
          href={`/blog/topic/${topic.slug}`}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
            activeSlug === topic.slug
              ? "bg-[var(--brand-primary)] text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200",
          )}
        >
          {topic.label}
          <span className="ml-1.5 text-xs opacity-80">{topic.count}</span>
        </Link>
      ))}
    </nav>
  );
}
