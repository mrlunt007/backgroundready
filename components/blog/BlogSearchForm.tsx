type BlogSearchFormProps = {
  defaultQuery?: string;
};

export function BlogSearchForm({ defaultQuery = "" }: BlogSearchFormProps) {
  return (
    <form action="/blog" method="get" className="w-full max-w-xl" role="search">
      <label htmlFor="blog-search" className="sr-only">
        Search guides
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="blog-search"
          type="search"
          name="q"
          defaultValue={defaultQuery}
          placeholder="Search TWN freeze, TWN report, background checks..."
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900 shadow-sm outline-none ring-[var(--brand-primary)] placeholder:text-slate-400 focus:ring-2"
        />
        <button
          type="submit"
          className="rounded-xl bg-[var(--brand-primary)] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[var(--brand-primary)]/30 transition-colors hover:bg-[var(--brand-primary-hover)]"
        >
          Search
        </button>
      </div>
    </form>
  );
}
