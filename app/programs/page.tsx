import Link from "next/link";
import { body, display } from "../fonts";
import Hero from "../components/ProgramsHero";
import LanguageCourseCard from "./LanguageCourseCard";
import CTASection from "../components/CTASection";
import { getPrograms } from "../lib/sanity";
import { createPageMetadata } from "../seo";

export const metadata = createPageMetadata({
  title: "Courses and training programmes in Eldoret",
  description: "Explore IELTS, PTE, German, English, healthcare and computer training programmes at Aussiz Education & Training in Eldoret, Kenya.",
  path: "/programs",
});

const routes: Record<string, string> = {
  "computer-packages": "/programs/computer_packages",
  german: "/programs/german",
  ielts: "/programs/ielts",
  "ielts-booking": "/programs/ielts-booking",
  pte: "/programs/pte",
  "english-as-a-second-language": "/programs/english-as-a-second-language",
};

export default async function ProgramsPage() {
  const programs = await getPrograms();

  return (
    <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-hero-body)] [color-scheme:light]`}>
      <Hero
        title="Select a course below"
        subtitle="Prepare for IELTS or PTE, learn German or English, or build your computer skills with practical courses from our Eldoret team."
        backgroundImage={programs.find((program) => program.featured)?.image ?? programs[0]?.image}
        ctaPrimary={{ label: "Book IELTS exam", href: "/programs/ielts-booking" }}
        ctaSecondary={{ label: "Explore courses", href: "#programs" }}
      />

      <section id="programs" className="scroll-mt-4 bg-[#F3F6F9] px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between md:gap-8">
            <div>
              <h2 className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] md:text-4xl">
                Our programs
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">
                Choose from our range of courses designed to help you achieve your goals.
              </p>
            </div>
            <Link
              href="/programs/ielts-booking"
              className="inline-flex shrink-0 items-center justify-center rounded-sm border border-[#003347]/30 bg-white px-6 py-2.5 text-sm font-semibold text-[#003347] transition-colors hover:border-[#003347] hover:bg-[#003347] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347]"
            >
              Book IELTS exam
            </Link>
          </div>

          {programs.length ? (
            <div className="grid auto-rows-[280px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {programs.map((program, index) => (
                <LanguageCourseCard
                  key={program._id}
                  image={program.image}
                  title={program.title}
                  level={program.level}
                  duration={program.duration}
                  href={routes[program.slug] ?? `/programs/${program.slug}`}
                  span={index === 0 ? "col-span-1 sm:col-span-2" : undefined}
                  isFeatured={program.featured}
                />
              ))}
            </div>
          ) : (
            <p className="rounded-sm border border-t-4 border-[#003347]/15 border-t-[#003347] bg-white p-8 text-center text-slate-600">
              Programs are temporarily unavailable. Please contact us for course information.
            </p>
          )}
        </div>
      </section>
      <CTASection />
    </div>
  );
}
