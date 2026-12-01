import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { body, display } from "../fonts";
import { getPosts, type Post } from "../lib/sanity";
import SanityImageView from "./SanityImageView";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Africa/Nairobi",
  });
}

function PostImage({ post, sizes }: { post: Post; sizes: string }) {
  if (!post.featuredImage) {
    return <div aria-hidden="true" className="aspect-video w-full bg-[#003347]/8" />;
  }
  return <SanityImageView image={post.featuredImage} width={1200} height={675} fit="cover" sizes={sizes} />;
}

function PostMeta({ post }: { post: Post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="rounded-sm bg-[#E97304] px-2.5 py-1 text-xs font-semibold text-[#003347]">{post.category || "News"}</span>
      <time dateTime={post.publishedAt} className="text-xs font-medium text-slate-500">{formatDate(post.publishedAt)}</time>
    </div>
  );
}

function FeaturedPost({ post }: { post: Post }) {
  return (
    <Link href={`/news/${post.slug}`} className="group grid overflow-hidden rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white transition-colors hover:border-[#003347]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347] md:grid-cols-5">
      <div className="md:col-span-3">
        <PostImage post={post} sizes="(max-width: 768px) 100vw, 60vw" />
      </div>
      <div className="flex flex-col justify-center gap-4 p-5 sm:p-7 md:col-span-2">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-[#003347]">Spotlight</span>
          <span aria-hidden="true" className="h-0.5 w-8 bg-[#E97304]" />
        </div>
        <PostMeta post={post} />
        <h3 className="font-[family-name:var(--font-hero-display)] text-2xl font-bold leading-tight tracking-tight text-[#003347] group-hover:underline group-hover:decoration-[#E97304] group-hover:decoration-2 group-hover:underline-offset-4">{post.title}</h3>
        {post.excerpt && <p className="line-clamp-4 leading-relaxed text-slate-600">{post.excerpt}</p>}
        <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#003347]">Read update <HiArrowRight aria-hidden="true" className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}

function UpdateCard({ post }: { post: Post }) {
  return (
    <Link href={`/news/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white transition-colors hover:border-[#003347]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347]">
      <PostImage post={post} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <PostMeta post={post} />
        <h3 className="font-[family-name:var(--font-hero-display)] text-lg font-bold leading-snug tracking-tight text-[#003347] group-hover:underline group-hover:decoration-[#E97304] group-hover:decoration-2 group-hover:underline-offset-4">{post.title}</h3>
        {post.excerpt && <p className="line-clamp-3 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>}
        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#003347]">Read update <HiArrowRight aria-hidden="true" className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}

export default async function HomeNewsSpotlight() {
  const posts = (await getPosts()).slice(0, 3);
  const [spotlight, ...updates] = posts;

  return (
    <section aria-labelledby="home-news-heading" className={`${display.variable} ${body.variable} bg-[#F3F6F9] px-4 py-12 font-[family-name:var(--font-hero-body)] sm:px-6 md:py-16`}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold text-slate-600">What’s happening at Aussiz</p>
            <h2 id="home-news-heading" className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">News and updates</h2>
          </div>
          <Link href="/news" className="inline-flex items-center gap-2 font-semibold text-[#003347] underline decoration-[#E97304] decoration-2 underline-offset-4 hover:bg-[#E97304]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347]">View all news <HiArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
        </div>

        {spotlight ? (
          <>
            <FeaturedPost post={spotlight} />
            {updates.length > 0 && (
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {updates.map((post) => <UpdateCard key={post._id} post={post} />)}
              </div>
            )}
          </>
        ) : (
          <p className="rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white p-6 text-slate-600">New articles and course updates will appear here. <Link href="/news" className="font-semibold text-[#003347] underline decoration-[#E97304] decoration-2 underline-offset-4">Browse news</Link>.</p>
        )}
      </div>
    </section>
  );
}
