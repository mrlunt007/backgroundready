import Link from "next/link";
import { getBlogPostBySlug } from "@/lib/content/blog";
import { LEARNING_PATHS } from "@/lib/content/blog-topics";

export function LearningPaths() {
  const paths = LEARNING_PATHS.map((path) => ({
    ...path,
    posts: path.slugs
      .map((slug) => getBlogPostBySlug(slug))
      .filter((post): post is NonNullable<typeof post> => Boolean(post)),
  })).filter((path) => path.posts.length > 0);

  if (paths.length === 0) return null;

  return (
    <section aria-labelledby="learning-paths-heading">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">
        Learning paths
      </p>
      <h2
        id="learning-paths-heading"
        className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy-900"
      >
        Read in an order that matches your situation
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
        These short sequences take you from the basics to the next practical step,
        so you can learn what matters without hunting through every article.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {paths.map((path) => (
          <div
            key={path.id}
            className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/5"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-primary)]">
              {path.eyebrow}
            </p>
            <h3 className="mt-2 font-serif text-xl font-semibold text-navy-900">
              {path.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {path.description}
            </p>
            <ol className="mt-5 space-y-3">
              {path.posts.map((post, index) => (
                <li key={post.slug} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--brand-subtle)] text-xs font-bold text-[var(--brand-primary-dark)]">
                    {index + 1}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-sm font-medium leading-snug text-navy-900 hover:text-[var(--brand-primary-dark)]"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
