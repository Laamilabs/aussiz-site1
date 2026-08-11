// app/programs/languages/page.tsx
import Hero from "../components/ProgramsHero";
import LanguageCourseCard from "./LanguageCourseCard";
import CTASection from "../components/CTASection";

export const metadata = {
  title: "Language Courses & Test Prep | Aussiz Education",
  description: "IELTS, PTE Academic, German language training, Computer Packages, and Caregiving courses at Aussiz Education & Training Ltd in Eldoret, Kenya.",
};

const programs = [
  {
    image: "/programs/computer.jpg",
    title: "Computer Packages",
    level: "Beginner to Advanced",
    duration: "1 Month",
    href: "/programs/computer_packages",
    span: "col-span-2" // Makes this card wider
  },
  {
    image: "/programs/language.jpg",
    title: "PTE Academic",
    level: "Intermediate+",
    duration: "4 Weeks",
    href: "/programs/pte"
  },
  {
    image: "/programs/complab1.png",
    title: "IELTS Training",
    level: "Academic & General",
    duration: "4 Weeks",
    href: "/programs/ielts",
    isFeatured: true // Highlights this card
  },
  {
    image: "/programs/german.jpg",
    title: "German A1-B2",
    level: "Goethe Cert Prep",
    duration: "2 Months/Level",
    href: "/programs/german"
  },
  {
    image: "/programs/care.jpg",
    title: "Caregiving",
    level: "Professional Cert",
    duration: "6 Months",
    href: "/programs/caregiving",
    span: "col-span-2" // Makes this card wider
  },
  {
    image: "/programs/ieltscup.jpg",
    title: "IELTS Exam Booking",
    level: "Academic & General",
    duration: "4 Weeks",
    href: "/programs/ielts",
    isFeatured: true // Highlights this card
  }
];

export default function LanguagesPage() {
  return (
    <div>
      <Hero
        title="SELECT A COURSE BELOW"
        subtitle="Whether you're preparing for IELTS or PTE Academic, learning German for migration, mastering computer skills, or starting a career in caregiving - our expert trainers provide practical, results-driven instruction to help you achieve your goals with confidence."
        ctaPrimary={{
          label: "Book IELTS Exam",
          href: "/programs/ielts-booking",
        }}
        ctaSecondary={{
          label: "Explore Courses",
          href: "/programs/ielts",
        }}
      />

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-10 flex items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl font-bold text-[#52658C]">Our Programs</h2>
              <p className="mt-2 text-[#52658C]/70 max-w-2xl">
                Choose from our comprehensive range of courses designed to help you achieve your goals
              </p>
            </div>
            <a
              href="/programs"
              className="inline-block rounded-lg border border-[#52658C] px-6 py-2.5 text-sm font-semibold text-[#52658C] hover:bg-[#52658C] hover:text-white transition-colors duration-300"
            >
              View All
            </a>
          </div>

          {/* Bento Grid - 3 columns */}
          <div className="grid grid-cols-3 gap-6 auto-rows-[280px]">
            {programs.map((program, index) => (
              <LanguageCourseCard
                key={index}
                image={program.image}
                title={program.title}
                level={program.level}
                duration={program.duration}
                href={program.href}
                span={program.span}
                isFeatured={program.isFeatured}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}