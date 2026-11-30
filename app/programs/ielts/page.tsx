import Link from "next/link";
import Hero from "../../components/Hero";
import { getProgramImage } from "../../lib/sanity";
import { createPageMetadata } from "../../seo";
import { body, display } from "../../fonts";

export const metadata = createPageMetadata({
  title: "IELTS Academic and General training in Eldoret",
  description: "Prepare for IELTS Academic or General Training with certified trainers, classroom lessons and online classes at Aussiz Education in Eldoret.",
  path: "/programs/ielts",
});

const modules = [
  {
    label: "Academic",
    title: "IELTS Academic",
    description: "For people applying for higher education or professional registration. Build the reading, writing, listening and speaking skills needed for university-level study.",
    points: [
      "Academic reading and writing strategies",
      "Complex listening comprehension practice",
      "Structured speaking interviews",
      "Weekly mock tests with detailed feedback",
    ],
  },
  {
    label: "General Training",
    title: "IELTS General Training",
    description: "For people migrating to English-speaking countries or seeking work experience. Focus on practical English for social and workplace contexts.",
    points: [
      "Everyday reading and writing tasks",
      "Workplace communication skills",
      "Social conversation practice",
      "Test format familiarisation and timed practice",
    ],
  },
];

const options = [
  {
    title: "Classroom training",
    description: "Learn in person at our Eldoret venue in small groups, with direct interaction and feedback from certified trainers.",
  },
  {
    title: "Online training",
    description: "Join live virtual classes from anywhere in Kenya, with the same curriculum and flexible scheduling.",
  },
];

const buttonClass = "inline-flex min-h-12 items-center justify-center rounded-sm bg-[#E97304] px-6 py-3 font-semibold text-[#003347] transition-colors hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347]";

export default async function IELTSPage() {
  const backgroundImage = await getProgramImage("ielts");
  return (
    <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-hero-body)] [color-scheme:light]`}>
      <Hero
        backgroundImage={backgroundImage}
        title="IELTS training"
        subtitle="Prepare for IELTS Academic or General Training with certified language trainers. Classroom and online options are available."
        ctaPrimary={{ label: "Enrol in training", href: "/contact" }}
        ctaSecondary={{ label: "Book an exam", href: "/programs/ielts-booking" }}
      />

      <section aria-labelledby="training-heading" className="bg-[#F3F6F9] px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="mb-2 text-sm font-semibold text-slate-600">Choose your preparation path</p>
              <h2 id="training-heading" className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">Training modules</h2>
            </div>
            <Link href="/programs/ielts-booking" className={buttonClass}>Book an IELTS exam <span aria-hidden="true" className="ml-2">→</span></Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {modules.map((module) => (
              <article key={module.title} className="rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white p-5 sm:p-7">
                <span className="inline-block rounded-sm bg-[#E97304] px-2.5 py-1 text-xs font-semibold text-[#003347]">{module.label}</span>
                <h3 className="mt-4 font-[family-name:var(--font-hero-display)] text-2xl font-bold tracking-tight text-[#003347]">{module.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{module.description}</p>
                <ul className="mt-5 space-y-2 border-t border-[#003347]/15 pt-4 text-sm text-slate-700">
                  {module.points.map((point) => <li key={point} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E97304]" />{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="schedule-heading" className="bg-white px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <p className="mb-2 text-sm font-semibold text-slate-600">Study in a way that works for you</p>
            <h2 id="schedule-heading" className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">Schedule options</h2>
          </div>
          <div className="grid border-y border-[#003347]/15 sm:grid-cols-2 sm:divide-x sm:divide-[#003347]/15">
            {options.map((option) => (
              <article key={option.title} className="border-t-4 border-[#003347] px-5 py-6 sm:px-7">
                <h3 className="font-[family-name:var(--font-hero-display)] text-xl font-bold tracking-tight text-[#003347]">{option.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{option.description}</p>
                <Link href="/contact" className="mt-5 inline-flex items-center gap-2 font-semibold text-[#003347] underline decoration-[#E97304] decoration-2 underline-offset-4 hover:text-[#E97304] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003347]">Ask about training <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-4 border-[#E97304] bg-[#003347] px-4 py-10 text-white sm:px-6 md:py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-hero-display)] text-2xl font-bold tracking-tight sm:text-3xl">Ready to choose your test date?</h2>
            <p className="mt-2 text-white/75">View available IELTS exam dates at our Eldoret venue.</p>
          </div>
          <Link href="/programs/ielts-booking" className={buttonClass}>Book an exam <span aria-hidden="true" className="ml-2">→</span></Link>
        </div>
      </section>
    </div>
  );
}
