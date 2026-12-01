"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import CourseCard from "./CourseCard";
import type { Program } from "../lib/sanity";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Keyboard } from "swiper/modules";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import "swiper/css";

const routes: Record<string, string> = {
  "computer-packages": "/programs/computer_packages",
  german: "/programs/german",
  ielts: "/programs/ielts",
  pte: "/programs/pte",
  "english-as-a-second-language": "/programs/english-as-a-second-language",
};

type CarouselPosition = {
  start: number;
  end: number;
  canGoBack: boolean;
  canGoForward: boolean;
};

export default function CoursesCarousel({ programs }: { programs: Program[] }) {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [position, setPosition] = useState<CarouselPosition>({
    start: 1,
    end: Math.min(programs.length, 3),
    canGoBack: false,
    canGoForward: programs.length > 3,
  });

  function updatePosition(swiper: SwiperInstance) {
    const total = programs.length;
    const configuredViews = swiper.params.slidesPerView;
    const visible = typeof configuredViews === "number" ? Math.ceil(configuredViews) : 1;
    const start = Math.min(swiper.activeIndex + 1, Math.max(1, total - visible + 1));

    setPosition({
      start,
      end: Math.min(total, start + visible - 1),
      canGoBack: !swiper.isBeginning,
      canGoForward: !swiper.isEnd,
    });
  }

  if (!programs.length) {
    return (
      <p className="rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white p-6 text-slate-600">
        Course information is temporarily unavailable. <Link href="/programs" className="font-semibold text-[#003347] underline decoration-[#E97304] decoration-2 underline-offset-4">View all programmes</Link> or contact us for help.
      </p>
    );
  }

  return (
    <div>
      <Swiper
        modules={[A11y, Keyboard]}
        role="region"
        aria-label="Featured courses"
        aria-roledescription="carousel"
        spaceBetween={20}
        slidesPerView={1}
        watchOverflow
        keyboard={{ enabled: true, onlyInViewport: true }}
        breakpoints={{ 640: { slidesPerView: 2, spaceBetween: 20 }, 1024: { slidesPerView: 3, spaceBetween: 24 } }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          updatePosition(swiper);
        }}
        onSlideChange={updatePosition}
        onResize={updatePosition}
        onBreakpoint={updatePosition}
        className="!pb-1"
      >
        {programs.map((program) => {
          const href = routes[program.slug] ?? `/programs/${program.slug}`;
          return (
            <SwiperSlide key={program._id} className="!h-auto">
              <CourseCard
                image={program.image}
                category={program.category}
                title={program.title}
                level={program.level || "All levels"}
                detail1={program.duration || "Contact us"}
                detail2={program.format || "Training"}
                price={program.price || "Contact us"}
                href={href}
                startHref={href === "/programs/ielts" ? "/programs/ielts-booking" : undefined}
              />
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#003347]/15 pt-4">
        <p className="text-sm text-slate-600" aria-live="polite" aria-atomic="true">
          Showing {position.start}–{position.end} of {programs.length} {programs.length === 1 ? "course" : "courses"}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Show previous courses"
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={!position.canGoBack}
            className="grid h-11 w-11 place-items-center rounded-sm border border-[#003347]/25 text-xl text-[#003347] transition-colors hover:bg-[#003347] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304] disabled:cursor-default disabled:opacity-40"
          >
            <HiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Show next courses"
            onClick={() => swiperRef.current?.slideNext()}
            disabled={!position.canGoForward}
            className="grid h-11 w-11 place-items-center rounded-sm border border-[#003347]/25 text-xl text-[#003347] transition-colors hover:bg-[#003347] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304] disabled:cursor-default disabled:opacity-40"
          >
            <HiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
