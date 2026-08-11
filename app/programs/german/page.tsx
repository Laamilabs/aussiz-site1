import Hero from "../../components/Hero";
import CourseCard from "../../components/CourseCard";

export const metadata = {
  title: "German Language Training (A1 - B2)",
  description: "German language courses from Beginner (A1) to Upper-Intermediate (B2) at Aussiz Education. Preparation for Goethe-Institut certifications.",
};

export default function GermanPage() {
  const levels = [
    { code: "A1", name: "Beginner", desc: "Basic introductions, everyday phrases, simple interactions. Ideal for absolute beginners with no prior German knowledge.", color: "bg-green-100 text-green-800" },
    { code: "A2", name: "Elementary", desc: "Build on basics with expanded vocabulary and grammar. Handle routine tasks and describe experiences, background, and immediate needs.", color: "bg-blue-100 text-blue-800" },
    { code: "B1", name: "Intermediate", desc: "Express opinions, understand main points of clear standard speech, and deal with most situations likely to arise while travelling.", color: "bg-yellow-100 text-yellow-800" },
    { code: "B2", name: "Upper-Intermediate", desc: "Understand complex texts, interact with fluency, and produce clear detailed text on a wide range of subjects. Target for Goethe-Zertifikat B2.", color: "bg-red-100 text-red-800" },
  ];

  return (
    <div>
      <Hero
        title="German Language Courses"
        subtitle="From absolute beginner to upper-intermediate (A1-B2). Prepare for Goethe-Institut certifications for study, work, or healthcare opportunities in Germany."
        ctaPrimary={{ label: "Start Learning", href: "/contact" }}
        ctaSecondary={{ label: "View Syllabus", href: "#levels" }}
      />

      <section id="levels" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-baltic-blue mb-2 text-center">
            Level Breakdown
          </h2>
          <p className="text-center text-gray-600 mb-10">
            Each level builds on the previous one, following the CEFR framework.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {levels.map((level) => (
              <div key={level.code} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-4 ${level.color}`}>
                  {level.code}
                </span>
                <h3 className="text-lg font-semibold text-baltic-blue mb-2">
                  {level.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{level.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-baltic-blue mt-16 mb-8 text-center">
            Certification Pathway
          </h2>
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm max-w-3xl mx-auto">
            <p className="text-gray-700 leading-relaxed mb-4">
              The Goethe-Institut certification is globally recognized for German language proficiency. Our curriculum prepares students for each level of the exam, with focused practice on reading, writing, listening, and speaking components.
            </p>
            <ul className="space-y-2 text-sm text-gray-700 list-disc list-inside">
              <li>A1 — Start Deutsch 1 exam preparation</li>
              <li>A2 — Start Deutsch 2 exam preparation</li>
              <li>B1 — Goethe-Zertifikat B1 exam preparation</li>
              <li>B2 — Goethe-Zertifikat B2 exam preparation</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}