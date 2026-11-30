import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { body, display } from "./fonts";

export const metadata: Metadata = {
  title: "Aussiz Education & Training Ltd",
  description:
    "Official British Council IELTS Test Centre in Eldoret, Kenya. Offering IELTS, PTE Academic, and German Language training from A1 to B2.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
