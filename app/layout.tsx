import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { body, display } from "./fonts";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://aussizeducationandtraining.net").replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "IELTS Testing and Training in Eldoret and Kitale | Aussiz Education",
  description:
    "Prepare for IELTS and sit your exam at an official British Council test centre in Eldoret. Visit Aussiz Education in Eldoret or Kitale for language and computer training.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "IELTS Testing and Training in Eldoret and Kitale | Aussiz Education",
    description: "IELTS preparation and official British Council IELTS examinations in Eldoret, with training available in Kitale.",
    url: siteUrl,
    siteName: "Aussiz Education & Training Ltd",
    locale: "en_KE",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "IELTS test centre and language training at Aussiz Education in Eldoret" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IELTS Testing and Training in Eldoret and Kitale | Aussiz Education",
    description: "IELTS preparation and examinations in Eldoret, with training and a branch in Kitale.",
    images: ["/opengraph-image"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${siteUrl}/#organization`,
      name: "Aussiz Education & Training Ltd",
      url: siteUrl,
      logo: `${siteUrl}/logo.png`,
      description: "IELTS preparation and official British Council IELTS examinations in Eldoret, with language and computer training in Eldoret and Kitale.",
      telephone: ["+254725990232", "+254748822787"],
      sameAs: ["https://maps.app.goo.gl/e8VdHBTcAyKTXRcD8", "https://www.tiktok.com/@aussizeducationieltseld"],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#eldoret-centre`,
      name: "Aussiz Education & Training Ltd — Eldoret centre",
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      url: `${siteUrl}/contact#eldoret-centre`,
      image: `${siteUrl}/class.jpg`,
      telephone: "+254725990232",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Komora Centre, 4th Floor, Rooms 413 & 415",
        addressLocality: "Eldoret",
        addressCountry: "KE",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "17:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "09:00",
          closes: "13:00",
        },
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#kitale-branch`,
      name: "Aussiz Education & Training Ltd — Kitale branch",
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      url: `${siteUrl}/contact#kitale-branch`,
      telephone: ["+254748822787", "+254725990232"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Teryet Business Center, Room 28",
        addressLocality: "Kitale",
        addressCountry: "KE",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased [color-scheme:light]`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-hero-body)]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
