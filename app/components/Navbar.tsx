"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HiOutlineMenuAlt3,
  HiOutlineX,
} from "react-icons/hi";
import {
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Courses", href: "/programs" },
    { name: "News", href: "/news" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-[#003347] border-b border-gray-100 dark:border-gray-800 shadow-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Aussiz Logo"
              className="h-12 w-auto"
            />

            <div className="hidden lg:block pl-4 border-l-2 border-[#52658C]">
              <h1 className="text-[#52658C] dark:text-white font-bold leading-tight">
                Aussiz Education
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-300">
                & Training LTD
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-700 dark:text-white hover:text-[#E97304] dark:hover:text-[#E97304] transition-colors duration-300 font-medium"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/programs/ielts-booking"
              className="bg-[#c30202] hover:bg-[#DB7A11] px-5 py-2 rounded-lg text-white font-semibold hover:scale-105 transition duration-200"
            >
              Book IELTS
            </Link>

            {/* Social Icons */}
            <div className="flex items-center gap-3 ml-2">

              <a
                href="https://www.tiktok.com/@aussizeducationieltseld?is_from_webapp=1&sender_device=pc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#52658C] hover:bg-[#E97304] text-white flex items-center justify-center transition-colors duration-200 hover:-translate-y-1"
              >
                <FaTiktok size={18} />
              </a>

              <a
                href="https://wa.me/2547XXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#52658C] hover:bg-[#E97304] text-white flex items-center justify-center transition-colors duration-200 hover:-translate-y-1"
              >
                <FaWhatsapp size={20} />
              </a>

            </div>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-gray-800 dark:text-white text-3xl focus:outline-none"
          >
            {open ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="bg-white dark:bg-[#003347] border-t border-gray-200 dark:border-white/10 flex flex-col">

          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-6 py-5 text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-[#52658C]/20 hover:text-[#E97304] dark:hover:text-[#E97304] transition font-medium"
            >
              {link.name}
            </Link>
          ))}

          <div className="px-6 py-5">

            <Link
              href="/programs/ielts-booking"
              onClick={() => setOpen(false)}
              className="block w-full text-center rounded-full bg-[#E97304] hover:bg-[#DB7A11] text-white font-semibold py-3 transition duration-200"
            >
              Book IELTS
            </Link>

            <div className="flex gap-4 mt-6">

              <a
                href="https://www.tiktok.com/@aussizeducationieltseld?is_from_webapp=1&sender_device=pc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#52658C] hover:bg-[#E97304] text-white flex items-center justify-center transition-colors"
              >
                <FaTiktok />
              </a>

              <a
                href="https://wa.me/2547XXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#52658C] hover:bg-[#E97304] text-white flex items-center justify-center transition-colors"
              >
                <FaWhatsapp />
              </a>

            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}