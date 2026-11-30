"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ui, uiDisplay as display } from "../fonts";
import { HiChevronDown, HiOutlineMenuAlt4, HiOutlineX } from "react-icons/hi";
import { FaTiktok } from "react-icons/fa";

// Brand wordmark: characterful, slightly condensed grotesque
// Navigation + UI text: clean, sharp, highly legible
const navLinks = [
  { name: "Home", href: "/" },
  {
    name: "Programmes",
    children: [
      { name: "All programmes", href: "/programs" },
      { name: "IELTS training", href: "/programs/ielts" },
      { name: "Book an IELTS exam", href: "/programs/ielts-booking" },
      { name: "PTE Academic", href: "/programs/pte" },
      { name: "German language", href: "/programs/german" },
      { name: "English as a second language", href: "/programs/english-as-a-second-language" },
      { name: "Computer packages", href: "/programs/computer_packages" },
    ],
  },
  { name: "News and updates", href: "/news" },
  {
    name: "About",
    children: [
      { name: "About Aussiz", href: "/about" },
      { name: "Testimonials", href: "/about/testimonials" },
    ],
  },
  { name: "Contact", href: "/contact" },
];

const TIKTOK_URL =
  "https://www.tiktok.com/@aussizeducationieltseld?is_from_webapp=1&sender_device=pc";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Compact the bar once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change and on Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const itemIsActive = (item: (typeof navLinks)[number]) =>
    ("href" in item && item.href ? isActive(item.href) : false) ||
    ("children" in item && item.children ? item.children.some((child) => pathname === child.href) : false);

  return (
    <header
      className={`${ui.className} sticky top-0 z-50 bg-white/95 backdrop-blur dark:bg-[#003347]/95 border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200 dark:border-white/10 shadow-[0_1px_0_0_rgba(0,51,71,0.04)]"
          : "border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="max-w-7xl mx-auto px-5 sm:px-8"
      >
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E97304]"
          >
            <Image
              src="/logo.png"
              alt="Aussiz logo"
              width={96}
              height={48}
              priority
              className={`w-auto transition-all duration-300 ${
                scrolled ? "h-10" : "h-12"
              }`}
            />
            <div
              className={`${display.className} hidden lg:block pl-3 border-l-2 border-[#E97304] leading-none`}
            >
              <span className="block text-[1.05rem] font-bold tracking-tight text-[#003347] dark:text-white">
                Aussiz Education
              </span>
              <span className="block mt-1 text-[0.8rem] font-semibold text-[#52658C] dark:text-white/60">
                &amp; Training Ltd
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const active = itemIsActive(link);
                return (
                  <li key={link.name}>
                    {"children" in link && link.children ? (
                      <details className="group relative">
                        <summary className={`flex cursor-pointer list-none items-center gap-1 rounded-sm px-3.5 py-2 text-[0.95rem] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E97304] [&::-webkit-details-marker]:hidden ${active ? "text-[#003347] dark:text-white" : "text-slate-600 dark:text-white/70 hover:text-[#003347] dark:hover:text-white"}`}>
                          {link.name}
                          <HiChevronDown aria-hidden="true" className="transition-transform group-open:rotate-180" />
                          <span aria-hidden="true" className={`absolute bottom-0 left-3.5 right-3.5 h-0.5 origin-left bg-[#E97304] transition-transform ${active ? "scale-x-100" : "scale-x-0"}`} />
                        </summary>
                        <ul className="absolute left-0 top-full z-50 mt-2 min-w-64 border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white py-2 text-left">
                          {link.children.map((child) => {
                            const childActive = pathname === child.href;
                            return <li key={child.href}><Link href={child.href} aria-current={childActive ? "page" : undefined} className={`block px-4 py-2.5 text-sm transition-colors hover:bg-[#F3F6F9] focus-visible:bg-[#F3F6F9] focus-visible:outline-none ${childActive ? "font-semibold text-[#003347]" : "text-slate-600 hover:text-[#003347]"}`}>{child.name}</Link></li>;
                          })}
                        </ul>
                      </details>
                    ) : (
                      <Link
                        href={"href" in link ? link.href : "/"}
                        aria-current={active ? "page" : undefined}
                        className={`relative block rounded-sm px-3.5 py-2 text-[0.95rem] font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E97304] ${active ? "text-[#003347] dark:text-white" : "text-slate-600 dark:text-white/70 hover:text-[#003347] dark:hover:text-white"}`}
                      >
                        {link.name}
                        <span aria-hidden="true" className={`absolute bottom-0.5 left-3.5 right-3.5 h-0.5 origin-left bg-[#E97304] transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0"}`} />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-3 pl-6 border-l border-slate-200 dark:border-white/10">
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aussiz on TikTok"
                className="grid place-items-center w-10 h-10 rounded-sm border border-slate-200 dark:border-white/15 text-[#003347] dark:text-white hover:bg-[#003347] hover:text-white hover:border-[#003347] dark:hover:bg-white dark:hover:text-[#003347] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304]"
              >
                <FaTiktok size={16} />
              </a>

              <Link
                href="/programs/ielts-booking"
                className="inline-flex items-center h-10 px-5 rounded-sm bg-[#E97304] hover:bg-[#c96103] text-white text-[0.95rem] font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347] dark:focus-visible:outline-white"
              >
                Book IELTS
              </Link>
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="lg:hidden grid place-items-center w-11 h-11 rounded-sm border border-slate-200 dark:border-white/15 text-[#003347] dark:text-white text-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304]"
          >
            {open ? <HiOutlineX /> : <HiOutlineMenuAlt4 />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        aria-hidden={!open}
        inert={!open}
        className={`lg:hidden grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#003347] px-5 sm:px-8 pb-6">
            <ul className="divide-y divide-slate-100 dark:divide-white/10">
              {navLinks.map((link) => {
                const active = itemIsActive(link);
                return (
                  <li key={link.name}>
                    {"children" in link && link.children ? (
                      <details open={active} className="group">
                        <summary className={`flex cursor-pointer list-none items-center justify-between py-4 text-lg font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304] ${active ? "text-[#003347] dark:text-white" : "text-slate-600 dark:text-white/70"}`}>
                          <span className={`border-l-2 pl-3 ${active ? "border-[#E97304]" : "border-transparent"}`}>{link.name}</span>
                          <HiChevronDown aria-hidden="true" className="mr-2 transition-transform group-open:rotate-180" />
                        </summary>
                        <ul className="mb-3 ml-3 border-l border-[#003347]/15 pl-3">
                          {link.children.map((child) => {
                            const childActive = pathname === child.href;
                            return <li key={child.href}><Link href={child.href} aria-current={childActive ? "page" : undefined} className={`block py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304] ${childActive ? "font-semibold text-[#003347] dark:text-white" : "text-slate-600 dark:text-white/70 hover:text-[#003347] dark:hover:text-white"}`}>{child.name}</Link></li>;
                          })}
                        </ul>
                      </details>
                    ) : (
                      <Link
                        href={"href" in link ? link.href : "/"}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between py-4 text-lg font-medium transition-colors ${active ? "text-[#003347] dark:text-white" : "text-slate-600 dark:text-white/70 hover:text-[#003347] dark:hover:text-white"}`}
                      >
                        <span className={`border-l-2 pl-3 ${active ? "border-[#E97304]" : "border-transparent"}`}>{link.name}</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex items-stretch gap-3">
              <Link
                href="/programs/ielts-booking"
                className="flex-1 inline-flex items-center justify-center h-12 rounded-sm bg-[#E97304] hover:bg-[#c96103] text-white font-semibold transition-colors"
              >
                Book IELTS
              </Link>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aussiz on TikTok"
                className="grid place-items-center w-12 h-12 rounded-sm border border-slate-200 dark:border-white/15 text-[#003347] dark:text-white hover:bg-[#003347] hover:text-white dark:hover:bg-white dark:hover:text-[#003347] transition-colors"
              >
                <FaTiktok size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
