"use client";

import CourseCard from "./CourseCard";
import type { Program } from "../lib/sanity";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const routes: Record<string, string> = {
  "computer-packages": "/programs/computer_packages",
  german: "/programs/german",
  ielts: "/programs/ielts",
  pte: "/programs/pte",
  "english-as-a-second-language": "/programs/english-as-a-second-language",
};

export default function CoursesCarousel({ programs }: { programs: Program[] }) {
  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={24}
      loop={programs.length > 3}
      autoplay={{ delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true }}
      breakpoints={{ 0: { slidesPerView: 1 }, 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
    >
      {programs.map((program) => {
        const href = routes[program.slug] ?? `/programs/${program.slug}`;
        return (
          <SwiperSlide key={program._id}>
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
  );
}
