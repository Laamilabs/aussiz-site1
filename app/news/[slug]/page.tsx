import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { HiArrowLeft } from "react-icons/hi";
import { body, display } from "../../fonts";
import SanityImageView from "../../components/SanityImageView";
import { postProjection, sanityClient, type Post, type SanityImage, urlForImage } from "../../lib/sanity";
import { createPageMetadata } from "../../seo";

const heading = "font-[family-name:var(--font-hero-display)] tracking-tight text-[#003347] scroll-mt-6";

const articleComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => (
      <div className="py-3">
        <SanityImageView image={value as SanityImage} />
      </div>
    ),
  },
  block: {
    h1: ({ children }) => <h2 className={`${heading} pt-8 text-3xl font-bold`}>{children}</h2>,
    h2: ({ children }) => <h2 className={`${heading} pt-7 text-2xl font-bold`}>{children}</h2>,
    h3: ({ children }) => <h3 className={`${heading} pt-6 text-xl font-bold`}>{children}</h3>,
    h4: ({ children }) => <h4 className={`${heading} pt-5 text-lg font-bold`}>{children}</h4>,
    h5: ({ children }) => <h5 className={`${heading} pt-5 text-base font-bold`}>{children}</h5>,
    h6: ({ children }) => (
      <h6 className={`${heading} pt-5 text-sm font-bold uppercase tracking-wider`}>{children}</h6>
    ),
    blockquote: ({ children }) => (
      <blockquote className="rounded-sm border-l-4 border-[#E97304] bg-[#F3F6F9] px-5 py-4 font-[family-name:var(--font-hero-display)] text-lg font-semibold leading-snug text-[#003347]">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc space-y-2 pl-6 marker:text-[#E97304]">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal space-y-2 pl-6 marker:font-semibold marker:text-[#003347]">{children}</ol>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const external = value?.href?.startsWith("http");
      return (
        <a
          href={value?.href}
          className="font-medium text-[#003347] underline decoration-[#E97304] decoration-2 underline-offset-4 transition-colors hover:bg-[#E97304]/15"
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  },
};

async function getPost(slug: string): Promise<Post | null> {
  try {
    return await sanityClient.fetch(
      `*[_type == "post" && slug.current == $slug && publishedAt <= now()][0] { ${postProjection} }`,
      { slug },
      { next: { revalidate: 300 } },
    );
  } catch (error) {
    console.error("Could not load article from Sanity", error);
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return post
    ? createPageMetadata({
        title: post.title,
        description: post.excerpt,
        path: `/news/${post.slug}`,
        image: post.featuredImage ? urlForImage(post.featuredImage, 1200, 630) : undefined,
      })
    : { title: "Article not found | Aussiz Education", robots: { index: false, follow: false } };
}

export default async function NewsArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const backLink = (
    <Link
      href="/news"
      className="inline-flex items-center gap-2 rounded-sm border border-[#003347]/25 bg-white px-3.5 py-2 text-sm font-semibold text-[#003347] transition-colors hover:border-[#003347] hover:bg-[#003347] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347]"
    >
      <HiArrowLeft className="h-4 w-4" />
      All news
    </Link>
  );

  return (
    <article
      className={`${display.variable} ${body.variable} bg-white px-4 py-10 font-[family-name:var(--font-hero-body)] [color-scheme:light] sm:px-6 md:py-14`}
    >
      <div className="mx-auto max-w-5xl">
        {backLink}

        {/* Header */}
        <header className="mx-auto mt-8 max-w-3xl border-t-4 border-[#003347] pt-6 md:mt-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-sm bg-[#E97304] px-2.5 py-1 text-xs font-semibold text-[#003347]">
              {post.category || "Blog"}
            </span>
            <time className="text-sm font-medium text-slate-500" dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString("en-KE", {
                dateStyle: "long",
                timeZone: "Africa/Nairobi",
              })}
            </time>
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-hero-display)] text-3xl font-bold leading-[1.1] tracking-tight text-balance text-[#003347] sm:text-4xl md:text-5xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-5 text-lg leading-relaxed text-slate-600 md:text-xl">{post.excerpt}</p>
          )}
        </header>

        {/* Featured image: wider than the text column */}
        {post.featuredImage && (
          <div className="mt-8 md:mt-10">
            <SanityImageView
              image={post.featuredImage}
              width={1400}
              height={788}
              fit="cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        )}

        {/* Body: comfortable reading width */}
        <div className="mx-auto mt-8 max-w-3xl space-y-5 text-[1.0625rem] leading-8 text-slate-700 md:mt-10">
          <PortableText value={post.body as never} components={articleComponents} />
        </div>

        {/* Gallery */}
        {post.gallery?.length ? (
          <section aria-labelledby="gallery-heading" className="mt-12 border-t border-[#003347]/15 pt-8">
            <h2 id="gallery-heading" className={`${heading} mb-6 text-2xl font-bold`}>
              Gallery
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {post.gallery.map((image, index) => (
                <SanityImageView
                  key={image._key || index}
                  image={image}
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* Footer */}
        <footer className="mx-auto mt-12 max-w-3xl border-t border-[#003347]/15 pt-6">{backLink}</footer>
      </div>
    </article>
  );
}
