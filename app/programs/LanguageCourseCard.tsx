"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import { body, display } from "../fonts";

interface LanguageCourseCardProps {
  image: string;
  title: string;
  level?: string;
  duration?: string;
  href: string;
  span?: string;
  isFeatured?: boolean;
}

export default function LanguageCourseCard({
  image,
  title,
  level,
  duration,
  href,
  span = "",
  isFeatured = false,
}: LanguageCourseCardProps) {
  const reduceMotion = useReducedMotion();

  // Bento grid: a featured (col-span-2) tile is taller on larger screens
  const getHeightClass = () => {
    if (span.includes("col-span-2")) return "row-span-1 min-h-[280px] sm:row-span-2 sm:min-h-[380px]";
    return "row-span-1 min-h-[280px]";
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      viewport={{ once: true }}
      className={`${display.variable} ${body.variable} ${span} ${getHeightClass()} h-full font-[family-name:var(--font-hero-body)]`}
    >
      <Link
        href={href}
        className="group relative isolate flex h-full w-full flex-col justify-end overflow-hidden rounded-sm border border-[#003347]/20 bg-[#003347] p-5 pt-32 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347] sm:p-6 sm:pt-32"
      >
        {/* Background image */}
        <Image
          src={image}
          alt=""
          fill
          quality={85}
          className="-z-10 object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Navy gradient keeps the text legible while the photo stays visible */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#00202e] via-[#003347]/55 to-transparent" />

        {/* Featured badge */}
        {isFeatured && (
          <span className="absolute right-4 top-4 rounded-sm bg-[#E97304] px-2.5 py-1 text-xs font-semibold text-[#003347]">
            Featured
          </span>
        )}

        {/* Content */}
        <div className="flex flex-col gap-2">
          {(level || duration) && (
            <div className="flex items-center gap-2.5 text-xs font-medium text-white/80">
              {level && <span>{level}</span>}
              {level && duration && (
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#E97304]" />
              )}
              {duration && <span>{duration}</span>}
            </div>
          )}

          <div className="flex items-end justify-between gap-4">
            <h3 className="line-clamp-2 font-[family-name:var(--font-hero-display)] text-xl font-bold leading-tight tracking-tight text-white md:text-2xl">
              {title}
            </h3>

            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/30 bg-white/10 text-white transition-colors duration-300 group-hover:border-[#E97304] group-hover:bg-[#E97304] group-hover:text-[#003347]"
            >
              <HiArrowRight className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>

        {/* Orange rule slides in along the bottom edge on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#E97304] motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-x-100"
        />
      </Link>
    </motion.div>
  );
}
