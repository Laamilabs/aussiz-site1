"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";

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
  // Determine card height & span logic for Bento Grid layout
  const getHeightClass = () => {
    if (span === "col-span-2") return "row-span-2 min-h-[380px]";
    return "row-span-1 min-h-[280px]";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className={`${span} ${getHeightClass()} h-full`}
    >
      <Link
        href={href}
        className="relative isolate flex h-full w-full flex-col justify-end overflow-hidden rounded-2xl px-6 pb-6 pt-32 group border border-white/10 hover:border-[#DB7A11]/50 transition-colors duration-500"
      >
        {/* High-Quality Background Image */}
        <Image
          src={image}
          alt={title}
          fill
          quality={90}
          className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* High-Contrast Gradient Overlay (Dark base prevents washed-out image look) */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500" />

        {/* Featured Badge */}
        {isFeatured && (
          <div className="absolute top-4 right-4 z-20 bg-[#DB7A11] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            Featured
          </div>
        )}

        {/* Minimal Content Overlay */}
        <div className="z-10 flex flex-col gap-1.5">
          {/* Subtle Level & Duration Row */}
          {(level || duration) && (
            <div className="flex items-center gap-2 text-xs font-medium text-gray-300">
              {level && <span>{level}</span>}
              {level && duration && <span className="text-[#DB7A11]">•</span>}
              {duration && <span>{duration}</span>}
            </div>
          )}

          {/* Title & Action Arrow */}
          <div className="flex items-end justify-between gap-4 mt-1">
            <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-[#DB7A11] transition-colors duration-300 line-clamp-2">
              {title}
            </h3>
            
            {/* Minimal Arrow Indicator */}
            <div className="p-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 group-hover:bg-[#DB7A11] group-hover:border-[#DB7A11] transition-all duration-300 shrink-0">
              <HiArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}