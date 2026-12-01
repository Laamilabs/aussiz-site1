import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { body, display } from "../fonts";
import { getPrograms } from "../lib/sanity";
import CoursesCarousel from "./CoursesCarousel";

export default async function CoursesGrid() {
  const programs = await getPrograms();

  return (
    <section className={`${display.variable} ${body.variable} bg-[#F3F6F9] px-4 py-12 font-[family-name:var(--font-hero-body)] [color-scheme:light] sm:px-6 md:py-16`}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold text-slate-600">Courses and training</p>
            <h2 className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">Explore our programmes</h2>
            <p className="mt-3 leading-relaxed text-slate-600">Compare course levels, study formats and fees, then visit the full programme guide for details.</p>
          </div>
          <Link
            href="/programs"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm border border-[#003347]/30 bg-white px-5 py-2.5 text-sm font-semibold text-[#003347] transition-colors hover:border-[#003347] hover:bg-[#003347] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347]"
          >
            View all programmes <HiArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <CoursesCarousel programs={programs} />
      </div>
    </section>
  );
}
