import { display } from "../fonts";
import { getPrograms } from "../lib/sanity";
import CoursesCarousel from "./CoursesCarousel";

export default async function CoursesGrid() {
  const programs = await getPrograms();

  return (
    <section className={`${display.variable} bg-[#F3F6F9] px-4 py-12 sm:px-6 md:py-16`}>
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] md:mb-10 md:text-4xl">
          Our programs
        </h2>
        <CoursesCarousel programs={programs} />
      </div>
    </section>
  );
}
