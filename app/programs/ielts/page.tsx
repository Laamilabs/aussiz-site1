import Hero from "../../components/Hero";
import CourseCard from "../../components/CourseCard";

export const metadata = {
  title: "IELTS Training — Academic & General",
  description: "IELTS Academic and General Training preparation with certified trainers. Classroom and online options available at Aussiz Education.",
};

export default function IELTSPage() {
  return (
    <div>
      <Hero
        title="IELTS Training"
        subtitle="Prepare for IELTS Academic or General Training with certified language trainers. Classroom and online options available."
        ctaPrimary={{ label: "Enroll Now", href: "/contact" }}
        ctaSecondary={{ label: "Book Exam", href: "/programs/ielts-booking" }}
      />

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-baltic-blue mb-8 text-center">
            Training Modules
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
              <span className="inline-block bg-harvest-orange text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                Academic
              </span>
              <h3 className="text-xl font-semibold text-baltic-blue mb-3">
                IELTS Academic
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Designed for those applying for higher education or professional registration. Covers advanced reading, writing, listening, and speaking skills required for university-level study.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>Academic Reading &amp; Writing strategies</li>
                <li>Complex listening comprehension practice</li>
                <li>Structured speaking interviews</li>
                <li>Weekly mock tests with detailed feedback</li>
              </ul>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
              <span className="inline-block bg-baltic-blue text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                General Training
              </span>
              <h3 className="text-xl font-semibold text-baltic-blue mb-3">
                IELTS General Training
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                For those migrating to English-speaking countries or seeking work experience. Focuses on everyday English skills in social and workplace contexts.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>Everyday reading &amp; writing tasks</li>
                <li>Workplace communication skills</li>
                <li>Social conversation practice</li>
                <li>Test format familiarization &amp; timed practice</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-baltic-blue mb-8 text-center">
            Schedule Options
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <CourseCard
              icon="🏫"
              title="Classroom Training"
              description="In-person sessions at our Eldoret venue. Small group classes with direct interaction and real-time feedback from certified trainers."
              href="/contact"
            />
            <CourseCard
              icon="💻"
              title="Online Training"
              description="Live virtual classes from anywhere in Kenya. Same certified trainers, same curriculum, flexible scheduling to fit your commitments."
              href="/contact"
            />
          </div>
        </div>
      </section>
    </div>
  );
}