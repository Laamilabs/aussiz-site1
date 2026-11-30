import type { Metadata } from "next";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://aussizeducationandtraining.net").replace(/\/+$/, "");

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
};

export function createPageMetadata({ title, description, path, image = "/opengraph-image" }: PageMetadataOptions): Metadata {
  const canonicalUrl = new URL(path, siteUrl).toString();
  const imageUrl = new URL(image, siteUrl).toString();
  const cleanDescription = description.replace(/\s+/g, " ").trim();
  const seoDescription = cleanDescription.length > 160
    ? `${cleanDescription.slice(0, 157).trimEnd()}…`
    : cleanDescription;

  return {
    title,
    description: seoDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description: seoDescription,
      url: canonicalUrl,
      siteName: "Aussiz Education & Training Ltd",
      locale: "en_KE",
      type: "website",
      images: [{ url: imageUrl, alt: `${title} — Aussiz Education & Training Ltd` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: seoDescription,
      images: [imageUrl],
    },
  };
}
