import {
  Bricolage_Grotesque,
  Hanken_Grotesk,
  Public_Sans,
  Schibsted_Grotesk,
} from "next/font/google";

// Load each Google font once so Turbopack can resolve a single font query.
export const display = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-hero-display",
  display: "swap",
});

export const body = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hero-body",
  display: "swap",
});

export const uiDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const ui = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
