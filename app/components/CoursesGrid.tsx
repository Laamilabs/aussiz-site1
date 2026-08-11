"use client";

import CourseCard from "./CourseCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function CoursesGrid() {
  const programs = [
    {
      image: "/programs/complab.jpg",
      category: "IT & Digital Skills",
      title: "Computer Packages",
      level: "Beginner to Advanced",
      detail1: "1 Month",
      detail2: "Certificate",
      price: "KES 3,500",
      href: "/programs/computer_packages",
    },
    {
      image: "/programs/pte.jpg",
      category: "Language Certification",
      title: "PTE Training",
      level: "Computer-Based",
      detail1: "4 Weeks",
      detail2: "Competence Training",
      price: "KES 10,000",
      href: "/programs/pte",
    },
    {
      image: "/programs/ieltscup.jpg",
      category: "Language Certification",
      title: "IELTS Training",
      level: "Academic & General",
      detail1: "4 Weeks",
      detail2: "Face to Face / Online",
      price: "KES 10,000 (F2F) | KES 12,000 (Online)",
      href: "/programs/ielts",
      startHref: "/programs/ielts-booking",
    },
    {
      image: "/programs/german.jpg",
      category: "Foreign Languages",
      title: "German Language",
      level: "Levels A1 to B2",
      detail1: "2 Months / Level",
      detail2: "Goethe Cert Prep",
      price: "KES 10,000 / Month",
      href: "/programs/german",
    },
    {
      image: "/programs/care.jpg",
      category: "Healthcare & Caregiving",
      title: "Caregiving Course",
      level: "Professional Cert",
      detail1: "6 Months",
      detail2: "Certificate",
      price: "KES 65,000",
      href: "/programs/caregiving",
    },
  ];

  return (
    <section className="bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-[#52658C]">
          Our Programs
        </h2>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={24}
          loop
          autoplay={{
            delay: 1000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {programs.map((program) => (
            <SwiperSlide key={program.title}>
              <CourseCard
                image={program.image}
                category={program.category}
                title={program.title}
                level={program.level}
                detail1={program.detail1}
                detail2={program.detail2}
                price={program.price}
                href={program.href}
                startHref={program.startHref}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}