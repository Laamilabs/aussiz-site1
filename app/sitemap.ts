import type { MetadataRoute } from "next";
import { getPosts } from "./lib/sanity";

export const revalidate = 300;

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://aussizeducationandtraining.net").replace(/\/+$/, "");

const staticRoutes = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/about/testimonials", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.5 },
  { path: "/news", changeFrequency: "daily", priority: 0.8 },
  { path: "/programs", changeFrequency: "weekly", priority: 0.8 },
  { path: "/programs/computer_packages", changeFrequency: "monthly", priority: 0.7 },
  { path: "/programs/english-as-a-second-language", changeFrequency: "monthly", priority: 0.7 },
  { path: "/programs/german", changeFrequency: "monthly", priority: 0.7 },
  { path: "/programs/ielts", changeFrequency: "monthly", priority: 0.8 },
  { path: "/programs/ielts-booking", changeFrequency: "weekly", priority: 0.7 },
  { path: "/programs/pte", changeFrequency: "monthly", priority: 0.7 },
] satisfies Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}>;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  return [
    ...staticRoutes.map(({ path, ...metadata }) => ({ url: `${siteUrl}${path}`, ...metadata })),
    ...posts.map((post) => ({
      url: `${siteUrl}/news/${post.slug}`,
      lastModified: post._updatedAt || post.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
