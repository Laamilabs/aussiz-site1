import Hero from "../../components/Hero";
import CourseCard from "../../components/CourseCard";

export const metadata = {
  title: "PTE Academic Training",
  description: "PTE Academic computer-based English test preparation with practice modules, mock tests, and targeted scoring strategies at Aussiz Education.",
};

export default function PTEPage() {
  return (
    <div>
      <Hero
        title="PTE Academic Training"
        subtitle="Computer-based English language testing preparation. Practice every module and build confidence for exam day."
        ctaPrimary={{ label: "Enroll in PTE Course", href: "/contact" }}
        ctaSecondary={{ label: "Take a Mock Test", href: "/contact" }}
      />

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-baltic-blue mb-8 text-center">
            What is PTE Academic?
          </h2>
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm mb-12 max-w-3xl mx-auto">
            <p className="text-gray-700 leading-relaxed mb-4">
              PTE Academic is a computer-based English language test for study abroad and immigration. Recognized by thousands of universities worldwide, it delivers fast, unbiased results through AI-scored assessments across Speaking, Writing, Reading, and Listening.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our preparation program covers all four modules with strategies tailored for the computerized format, including voice recording practice and timed writing exercises.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-baltic-blue mb-8 text-center">
            Preparation Modules
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <CourseCard
              icon="🗣️"
              title="Speaking &amp; Writing"
              description="Read aloud, repeat sentences, describe images, and write essays under timed conditions with AI scoring feedback."
              href="/contact"
            />
            <CourseCard
              icon="📖"
              title="Reading"
              description="Multiple-choice, re-order paragraphs, and fill-in-the-blanks with strategies for time management and comprehension."
              href="/contact"
            />
            <CourseCard
              icon="🎧"
              title="Listening"
              description="Summarize spoken text, multiple-choice questions, and dictation exercises with varied accents and speeds."
              href="/contact"
            />
            <CourseCard
              icon="📝"
              title="Mock Tests"
              description="Full-length timed mock tests simulating real exam conditions. Detailed score reports with targeted improvement plans."
              href="/contact"
            />
          </div>
        </div>
      </section>
    </div>
  );
}