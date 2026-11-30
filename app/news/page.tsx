import Link from "next/link";
import { HiArrowRight, HiArrowLeft } from "react-icons/hi";
import { body, display } from "../fonts";
import SanityImageView from "../components/SanityImageView";
import { getPosts } from "../lib/sanity";
import { createPageMetadata } from "../seo";

export const metadata = createPageMetadata({
  title: "Education news and updates from Aussiz",
  description: "Read news, announcements, course updates and learning resources from Aussiz Education & Training in Eldoret, Kenya.",
  path: "/news",
});

const PAGE_SIZE = 9; // cards per page (the featured article on page 1 is extra)

type Post = Awaited<ReturnType<typeof getPosts>>[number];

const categoryOf = (post: Post) => post.category || "News";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-KE", { dateStyle: "long", timeZone: "Africa/Nairobi" });

function buildHref(category?: string, page?: number) {
  const q = new URLSearchParams();
  if (category) q.set("category", category);
  if (page && page > 1) q.set("page", String(page));
  const s = q.toString();
  return s ? `/news?${s}` : "/news";
}

// 1 … 4 5 6 … 20
function pageNumbers(current: number, total: number) {
  const nums = [...new Set([1, total, current - 1, current, current + 1])]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push("gap");
    out.push(n);
  });
  return out;
}

function PostMeta({ post }: { post: Post }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="rounded-sm bg-[#E97304] px-2.5 py-1 text-xs font-semibold text-[#003347]">
        {categoryOf(post)}
      </span>
      <time className="text-xs font-medium text-slate-500" dateTime={post.publishedAt}>
        {formatDate(post.publishedAt)}
      </time>
    </div>
  );
}

function ImageOrPlaceholder({ post, sizes }: { post: Post; sizes: string }) {
  if (post.featuredImage) {
    return (
      <SanityImageView image={post.featuredImage} width={1200} height={675} fit="cover" sizes={sizes} />
    );
  }
  return <div aria-hidden="true" className="aspect-video w-full rounded-sm bg-[#003347]/8" />;
}

function FeaturedPost({ post }: { post: Post }) {
  return (
    <Link
      href={`/news/${post.slug}`}
      className="group grid gap-0 overflow-hidden rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white transition-colors hover:border-[#003347]/40 hover:border-t-[#003347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347] md:grid-cols-5"
    >
      <div className="md:col-span-3">
        <ImageOrPlaceholder post={post} sizes="(max-width: 768px) 100vw, 60vw" />
      </div>
      <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 md:col-span-2">
        <PostMeta post={post} />
        <h2 className="font-[family-name:var(--font-hero-display)] text-2xl font-bold leading-tight tracking-tight text-[#003347] md:text-3xl">
          {post.title}
        </h2>
        {post.excerpt && <p className="line-clamp-4 leading-relaxed text-slate-600">{post.excerpt}</p>}
        <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#003347]">
          Read article
          <HiArrowRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/news/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white transition-colors hover:border-[#003347]/40 hover:border-t-[#003347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347]"
    >
      <ImageOrPlaceholder post={post} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <PostMeta post={post} />
        <h2 className="font-[family-name:var(--font-hero-display)] text-lg font-bold leading-snug tracking-tight text-[#003347] group-hover:underline group-hover:decoration-[#E97304] group-hover:decoration-2 group-hover:underline-offset-4">
          {post.title}
        </h2>
        {post.excerpt && <p className="line-clamp-3 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>}
        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#003347]">
          Read article
          <HiArrowRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string; page?: string }>;
}) {
  const { category, page: pageParam } = (await searchParams) ?? {};
  const allPosts = [...(await getPosts())].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  // Categories, most used first
  const counts = new Map<string, number>();
  allPosts.forEach((p) => counts.set(categoryOf(p), (counts.get(categoryOf(p)) ?? 0) + 1));
  const categories = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name);

  const posts = category ? allPosts.filter((p) => categoryOf(p) === category) : allPosts;

  // First page leads with a featured article; the rest is paginated
  const requested = Math.max(1, parseInt(pageParam ?? "1", 10) || 1);
  const [lead, ...rest] = posts;
  const totalPages = Math.max(1, Math.ceil(rest.length / PAGE_SIZE));
  const page = Math.min(requested, totalPages);
  const showLead = page === 1 && lead;
  const pagePosts = page === 1 ? rest.slice(0, PAGE_SIZE) : rest.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-hero-body)] [color-scheme:light]`}>
      {/* Header */}
      <section className="border-b-4 border-[#E97304] bg-[#003347] px-4 py-12 text-white sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-[family-name:var(--font-hero-display)] text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            News &amp; updates
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-white/80 sm:text-lg">
            Updates and articles from Aussiz Education &amp; Training.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F6F9] px-4 py-10 sm:px-6 md:py-14">
        <div className="mx-auto max-w-7xl">
          {allPosts.length === 0 ? (
            <p className="rounded-sm border border-t-4 border-[#003347]/15 border-t-[#003347] bg-white p-8 text-center text-slate-600">
              There are no published articles yet. Please check back for updates.
            </p>
          ) : (
            <>
              {/* Category filter: plain links, so it works without client JavaScript */}
              {categories.length > 1 && (
                <nav aria-label="Filter by category" className="mb-8 flex flex-wrap gap-2">
                  {[undefined, ...categories].map((name) => {
                    const active = (name ?? "") === (category ?? "");
                    return (
                      <Link
                        key={name ?? "all"}
                        href={buildHref(name)}
                        aria-current={active ? "page" : undefined}
                        className={`rounded-sm border px-3.5 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347] ${
                          active
                            ? "border-[#003347] bg-[#003347] text-white"
                            : "border-[#003347]/25 bg-white text-[#003347] hover:border-[#003347]"
                        }`}
                      >
                        {name ?? "All"}
                      </Link>
                    );
                  })}
                </nav>
              )}

              {posts.length === 0 ? (
                <p className="rounded-sm border border-t-4 border-[#003347]/15 border-t-[#003347] bg-white p-8 text-center text-slate-600">
                  No articles in this category.{" "}
                  <Link href="/news" className="font-semibold text-[#003347] underline underline-offset-4">
                    View all articles
                  </Link>
                </p>
              ) : (
                <div className="space-y-8">
                  {showLead && <FeaturedPost post={lead} />}

                  {pagePosts.length > 0 && (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {pagePosts.map((post) => (
                        <PostCard key={post._id} post={post} />
                      ))}
                    </div>
                  )}

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2 pt-4">
                      {page > 1 && (
                        <Link
                          href={buildHref(category, page - 1)}
                          rel="prev"
                          className="inline-flex items-center gap-1.5 rounded-sm border border-[#003347]/25 bg-white px-3.5 py-2 text-sm font-semibold text-[#003347] hover:border-[#003347]"
                        >
                          <HiArrowLeft className="h-4 w-4" /> Previous
                        </Link>
                      )}
                      {pageNumbers(page, totalPages).map((n, i) =>
                        n === "gap" ? (
                          <span key={`gap-${i}`} aria-hidden="true" className="px-1 text-slate-500">
                            …
                          </span>
                        ) : (
                          <Link
                            key={n}
                            href={buildHref(category, n)}
                            aria-label={`Page ${n}`}
                            aria-current={n === page ? "page" : undefined}
                            className={`min-w-10 rounded-sm border px-3 py-2 text-center text-sm font-semibold ${
                              n === page
                                ? "border-[#003347] bg-[#003347] text-white"
                                : "border-[#003347]/25 bg-white text-[#003347] hover:border-[#003347]"
                            }`}
                          >
                            {n}
                          </Link>
                        )
                      )}
                      {page < totalPages && (
                        <Link
                          href={buildHref(category, page + 1)}
                          rel="next"
                          className="inline-flex items-center gap-1.5 rounded-sm border border-[#003347]/25 bg-white px-3.5 py-2 text-sm font-semibold text-[#003347] hover:border-[#003347]"
                        >
                          Next <HiArrowRight className="h-4 w-4" />
                        </Link>
                      )}
                    </nav>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
