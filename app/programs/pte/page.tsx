import Link from "next/link";
import Hero from "../../components/Hero";
import { getProgramImage } from "../../lib/sanity";
import { body, display } from "../../fonts";
import { createPageMetadata } from "../../seo";

export const metadata = createPageMetadata({
  title: "PTE Academic test preparation in Eldoret",
  description: "Prepare for the computer-based PTE Academic English test with speaking, writing, reading, listening practice and mock tests at Aussiz Education.",
  path: "/programs/pte",
});

const modules = [
  {
    number: "01",
    title: "Speaking and writing",
    description: "Practise reading aloud, repeating sentences, describing images and writing essays under timed conditions, with feedback on your responses.",
  },
  {
    number: "02",
    title: "Reading",
    description: "Work through multiple-choice questions, re-order paragraphs and fill-in-the-blanks while building comprehension and time-management strategies.",
  },
  {
    number: "03",
    title: "Listening",
    description: "Practise summarising spoken text, answering questions and dictation with a range of accents and speaking speeds.",
  },
  {
    number: "04",
    title: "Mock tests",
    description: "Take full-length timed practice tests that simulate exam conditions, then use score reports to target areas for improvement.",
  },
];

const buttonClass = "inline-flex min-h-12 items-center justify-center rounded-sm bg-[#E97304] px-6 py-3 font-semibold text-[#003347] transition-colors hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default async function PTEPage() {
  const backgroundImage = await getProgramImage("pte");
  return (
    <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-hero-body)] [color-scheme:light]`}>
      <Hero
        backgroundImage={backgroundImage}
        title="PTE Academic training"
        subtitle="Prepare for a computer-based English test with structured practice across every module and build confidence for exam day."
        ctaPrimary={{ label: "Enrol in PTE training", href: "/contact" }}
        ctaSecondary={{ label: "Explore preparation modules", href: "#preparation" }}
      />

      <section aria-labelledby="about-heading" className="bg-[#F3F6F9] px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="mb-2 text-sm font-semibold text-slate-600">Understand the test</p>
            <h2 id="about-heading" className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">What is PTE Academic?</h2>
          </div>
          <div className="space-y-4 border-t-4 border-[#003347] bg-white p-5 leading-relaxed text-slate-600 sm:p-7">
            <p>PTE Academic is a computer-based English language test used for study abroad and immigration. It assesses speaking, writing, reading and listening through computer-delivered tasks.</p>
            <p>Our preparation programme covers all four skills and focuses on the computer-based format, including voice-recording practice and timed writing exercises.</p>
          </div>
        </div>
      </section>

      <section id="preparation" aria-labelledby="preparation-heading" className="scroll-mt-24 bg-white px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <p className="mb-2 text-sm font-semibold text-slate-600">Build confidence section by section</p>
            <h2 id="preparation-heading" className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">Preparation modules</h2>
          </div>
          <ol className="grid gap-0 border-y border-[#003347]/15 md:grid-cols-2 md:divide-x md:divide-[#003347]/15">
            {modules.map((module, index) => (
              <li key={module.number} className={`border-t-4 border-[#003347] px-5 py-6 sm:px-7 ${index > 1 ? "md:border-t-0" : ""} ${index % 2 === 1 ? "md:pl-8" : "md:pr-8"}`}>
                <div className="flex items-start gap-4">
                  <span className="rounded-sm bg-[#E97304] px-2.5 py-1 text-sm font-bold text-[#003347]">{module.number}</span>
                  <div>
                    <h3 className="font-[family-name:var(--font-hero-display)] text-xl font-bold tracking-tight text-[#003347]">{module.title}</h3>
                    <p className="mt-3 leading-relaxed text-slate-600">{module.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t-4 border-[#E97304] bg-[#003347] px-4 py-10 text-white sm:px-6 md:py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-hero-display)] text-2xl font-bold tracking-tight sm:text-3xl">Plan your PTE preparation</h2>
            <p className="mt-2 text-white/75">Contact our team to discuss classes, practice and your test goals.</p>
          </div>
          <Link href="/contact" className={buttonClass}>Enquire about training <span aria-hidden="true" className="ml-2">→</span></Link>
        </div>
      </section>
    </div>
  );
}
