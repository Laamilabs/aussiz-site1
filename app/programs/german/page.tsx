import Link from "next/link";
import Hero from "../../components/Hero";
import { getProgramImage } from "../../lib/sanity";
import { createPageMetadata } from "../../seo";
import { body, display } from "../../fonts";

export const metadata = createPageMetadata({
  title: "German language courses A1–B2 in Eldoret",
  description: "Study German from beginner A1 to upper-intermediate B2 and prepare for Goethe-Institut certification at Aussiz Education in Eldoret, Kenya.",
  path: "/programs/german",
});

const levels = [
  { code: "A1", name: "Beginner", description: "Learn basic introductions and everyday phrases, and practise simple interactions. Suitable for learners with no prior German knowledge." },
  { code: "A2", name: "Elementary", description: "Build vocabulary and grammar to handle routine tasks and describe experiences, background and immediate needs." },
  { code: "B1", name: "Intermediate", description: "Express opinions, understand the main points of clear speech and handle common situations while travelling." },
  { code: "B2", name: "Upper-intermediate", description: "Understand complex texts, interact with fluency and write clearly on a wide range of subjects. A target for Goethe-Zertifikat B2." },
];

const exams = [
  ["A1", "Start Deutsch 1"],
  ["A2", "Start Deutsch 2"],
  ["B1", "Goethe-Zertifikat B1"],
  ["B2", "Goethe-Zertifikat B2"],
];

const buttonClass = "inline-flex min-h-12 items-center justify-center rounded-sm bg-[#E97304] px-6 py-3 font-semibold text-[#003347] transition-colors hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default async function GermanPage() {
  const backgroundImage = await getProgramImage("german");
  return (
    <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-hero-body)] [color-scheme:light]`}>
      <Hero
        backgroundImage={backgroundImage}
        title="German language courses"
        subtitle="Progress from beginner to upper-intermediate (A1–B2). Prepare for Goethe-Institut certifications for study, work or healthcare opportunities in Germany."
        ctaPrimary={{ label: "Enroll Now", href: "/contact" }}
        ctaSecondary={{ label: "View course levels", href: "#levels" }}
      />

      <section id="levels" aria-labelledby="levels-heading" className="scroll-mt-24 bg-[#F3F6F9] px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <p className="mb-2 text-sm font-semibold text-slate-600">A clear path from first words to fluency</p>
            <h2 id="levels-heading" className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">Course levels</h2>
            <p className="mt-3 leading-relaxed text-slate-600">Each level builds on the previous one and follows the Common European Framework of Reference (CEFR).</p>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {levels.map((level, index) => (
              <li key={level.code} className="rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-sm bg-[#E97304] px-2.5 py-1 text-sm font-bold text-[#003347]">{level.code}</span>
                  <span className="text-xs font-semibold text-slate-500">Level {index + 1} of 4</span>
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-hero-display)] text-xl font-bold tracking-tight text-[#003347]">{level.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{level.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="certification-heading" className="bg-white px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-2 text-sm font-semibold text-slate-600">Prepare with a recognised pathway</p>
            <h2 id="certification-heading" className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">Goethe-Institut certification</h2>
            <p className="mt-4 leading-relaxed text-slate-600">Goethe-Institut certificates are recognised internationally as proof of German language proficiency. Our curriculum prepares learners across reading, writing, listening and speaking.</p>
          </div>
          <div className="border-y border-[#003347]/15">
            {exams.map(([level, exam]) => (
              <div key={level} className="flex items-center justify-between gap-4 border-b border-[#003347]/15 py-4 last:border-b-0">
                <span className="rounded-sm bg-[#E97304] px-2.5 py-1 text-sm font-bold text-[#003347]">{level}</span>
                <span className="flex-1 font-semibold text-[#003347]">{exam} exam preparation</span>
                <span aria-hidden="true" className="text-[#E97304]">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-4 border-[#E97304] bg-[#003347] px-4 py-10 text-white sm:px-6 md:py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-hero-display)] text-2xl font-bold tracking-tight sm:text-3xl">Start learning German</h2>
            <p className="mt-2 text-white/75">Talk with our team about your current level and study goals.</p>
          </div>
          <Link href="/contact" className={buttonClass}>Enquire about a course <span aria-hidden="true" className="ml-2">→</span></Link>
        </div>
      </section>
    </div>
  );
}
