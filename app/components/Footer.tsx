import Link from "next/link";
import Image from "next/image";
import { ui, uiDisplay as display } from "../fonts";
import { FaTiktok } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

// Mirrors the routes in sitemap.ts
const courseLinks = [
  { name: "IELTS", href: "/programs/ielts" },
  { name: "Book an IELTS exam", href: "/programs/ielts-booking" },
  { name: "PTE", href: "/programs/pte" },
  { name: "German", href: "/programs/german" },
  { name: "English as a second language", href: "/programs/english-as-a-second-language" },
  { name: "Computer packages", href: "/programs/computer_packages" },
  { name: "All courses", href: "/programs" },
];

const companyLinks = [
  { name: "About us", href: "/about" },
  { name: "Testimonials", href: "/about/testimonials" },
  { name: "News and updates", href: "/news" },
  { name: "Contact", href: "/contact" },
];

const linkClass =
  "inline-block py-1 text-white/70 hover:text-white rounded-sm transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304]";

export default function Footer() {
  return (
    <footer
      className={`${ui.className} relative bg-cover bg-center text-white`}
      style={{ backgroundImage: "url('/mapfooter.jpg')" }}
    >
      {/* Navy overlay keeps the map as texture only */}
      <div className="absolute inset-0 bg-[#003347]/95" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Booking strip: the footer's one action */}
        <div className="flex flex-col gap-5 border-b border-white/10 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p
            className={`${display.className} text-2xl font-bold leading-tight tracking-tight sm:text-3xl max-w-md`}
          >
            Sit your IELTS at an official British Council centre in Eldoret.
          </p>
          <Link
            href="/programs/ielts-booking"
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-sm bg-[#E97304] px-7 font-semibold text-white transition-colors duration-200 hover:bg-[#c96103] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Book IELTS test
          </Link>
        </div>

        {/* Main grid */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          {/* Brand */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E97304]"
            >
              <Image
                src="/logo.png"
                alt=""
                width={96}
                height={56}
                className="h-14 w-auto"
              />
              <span
                className={`${display.className} block border-l-2 border-[#E97304] pl-3 leading-none`}
              >
                <span className="block text-lg font-bold tracking-tight">
                  Aussiz Education
                </span>
                <span className="mt-1 block text-sm font-semibold text-white/60">
                  &amp; Training Ltd
                </span>
              </span>
            </Link>

            <p className="max-w-xs leading-relaxed text-white/70">
              IELTS preparation and official British Council IELTS examinations
              in Eldoret, with a branch in Kitale.
            </p>

            <a
              aria-label="Aussiz Education on TikTok"
              href="https://www.tiktok.com/@aussizeducationieltseld"
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-sm border border-white/20 transition-colors duration-200 hover:border-[#E97304] hover:bg-[#E97304] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FaTiktok size={16} />
            </a>
          </div>

          {/* Courses */}
          <nav aria-label="Courses">
            <h2 className={`${display.className} mb-4 text-lg font-semibold`}>
              Courses
            </h2>
            <ul>
              {courseLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h2 className={`${display.className} mb-4 text-lg font-semibold`}>
              Aussiz
            </h2>
            <ul>
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit */}
          <div>
            <h2 className={`${display.className} mb-4 text-lg font-semibold`}>
              Visit us
            </h2>
            <address className="space-y-1 not-italic text-white/70 leading-relaxed">
              <p className="font-semibold text-white">Eldoret centre</p>
              <p>Komora Centre, 4th Floor</p>
              <p>Rooms 413 &amp; 415</p>
              <p>Eldoret, Kenya</p>
              <p><a href="tel:+254725990232" className="rounded-sm underline decoration-[#E97304] underline-offset-2">+254 725 990 232</a></p>
              <p className="pt-3 font-semibold text-white">Kitale branch</p>
              <p>Teryet Business Center, Room 28</p>
              <p>Kitale, Kenya</p>
              <p><a href="tel:+254748822787" className="rounded-sm underline decoration-[#E97304] underline-offset-2">+254 748 822 787</a></p>
              <p><a href="tel:+254725990232" className="rounded-sm underline decoration-[#E97304] underline-offset-2">+254 725 990 232</a></p>
            </address>
            <a
              href="mailto:info@aussizeducationandtraining.net"
              className="mt-4 inline-flex items-center gap-2 rounded-sm text-white/90 hover:text-[#E97304] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304]"
            >
              <HiOutlineMail className="text-lg" aria-hidden />
              info@aussizeducationandtraining.net
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-center text-sm text-white/60 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} Aussiz Education &amp; Training Ltd.
            All rights reserved.
          </p>
          <p>
            Designed &amp; developed by{" "}
            <a
              href="https://laamilabs.co.ke"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#E97304] hover:underline rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304]"
            >
              Laami Labs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
