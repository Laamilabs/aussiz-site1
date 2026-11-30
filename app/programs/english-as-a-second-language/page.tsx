import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { FaComments, FaHeadphones, FaBookOpen, FaPenFancy } from "react-icons/fa";
import { Schibsted_Grotesk, Public_Sans } from "next/font/google";
import Hero from "../../components/Hero";
import { getProgramImage } from "../../lib/sanity";
import { createPageMetadata } from "../../seo";

const display = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-hero-display",
  display: "swap",
});

const body = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hero-body",
  display: "swap",
});

export const metadata = createPageMetadata({
  title: "English language classes in Eldoret",
  description: "Build confidence in spoken and written English with practical English as a Second Language classes at Aussiz Education in Eldoret, Kenya.",
  path: "/programs/english-as-a-second-language",
});

const skills = [
  {
    icon: <FaComments />,
    title: "Speaking",
    text: "Practise conversations and pronunciation for everyday situations, so you can speak with confidence.",
  },
  {
    icon: <FaHeadphones />,
    title: "Listening",
    text: "Build listening comprehension through guided exercises based on real communication.",
  },
  {
    icon: <FaBookOpen />,
    title: "Reading",
    text: "Grow your vocabulary and reading confidence for study, work and daily life.",
  },
  {
    icon: <FaPenFancy />,
    title: "Writing",
    text: "Develop clear written communication for study and work.",
  },
];

const audiences = [
  { title: "Everyday life", text: "Communicate confidently in the situations you meet every day." },
  { title: "Education", text: "Build the English you need to study and keep up in class." },
  { title: "Work", text: "Speak and write clearly with colleagues, customers and employers." },
  {
    title: "Before an English test",
    text: "Build general English first, so you are ready to start test preparation.",
  },
];

const pathway = [
  {
    title: "Build general English",
    text: "Strengthen speaking, listening, reading and writing through structured lessons and practical communication exercises.",
  },
  {
    title: "Prepare for your test",
    text: "When you are ready, move on to focused preparation for IELTS or PTE.",
    links: [
      { label: "IELTS", href: "/programs/ielts" },
      { label: "PTE", href: "/programs/pte" },
    ],
  },
  {
    title: "Sit your exam with us",
    text: "Take the IELTS exam at our official British Council centre in Eldoret, in the same place you trained.",
    links: [{ label: "Book an IELTS exam", href: "/programs/ielts-booking" }],
  },
];

const heading = "font-[family-name:var(--font-hero-display)] font-bold tracking-tight text-[#003347]";

export default async function EnglishAsASecondLanguagePage() {
  const backgroundImage = await getProgramImage("english-as-a-second-language");

  return (
    <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-hero-body)] [color-scheme:light]`}>
      <Hero
        backgroundImage={backgroundImage}
        title="English as a Second Language"
        subtitle="Build practical English skills for everyday life, education, and work with supportive, guided language training."
        ctaPrimary={{ label: "Enroll now", href: "/contact" }}
        ctaSecondary={{ label: "Contact us", href: "/contact" }}
      />

      {/* Intro */}
      <section className="bg-white px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-5 lg:gap-14">
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold text-slate-500">About this course</p>
            <h2 className={`${heading} mt-2 text-3xl md:text-4xl`}>Practical English for everyday use</h2>
          </div>
          <div className="space-y-4 leading-relaxed text-slate-700 lg:col-span-3">
            <p>
              Strengthen speaking, listening, reading, and writing through structured lessons and practical
              communication exercises, with supportive, guided training from our team in Eldoret.
            </p>
            <p>
              Contact us for current class schedules and placement information.
            </p>
          </div>
        </div>
      </section>

      {/* Four skills */}
      <section className="bg-[#F3F6F9] px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className={`${heading} text-3xl md:text-4xl`}>Four skills, one course</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
            Every lesson works on the skills you use when you communicate in English.
          </p>

          <ul className="mt-8 grid list-none gap-px overflow-hidden rounded-sm border-t-4 border-[#003347] bg-[#003347]/15 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s) => (
              <li key={s.title} className="bg-white p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#003347] text-lg text-[#E97304]"
                >
                  {s.icon}
                </span>
                <h3 className={`${heading} mt-4 text-lg`}>{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who it's for */}
      <section className="bg-white px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className={`${heading} text-3xl md:text-4xl`}>Who this course is for</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <div
                key={a.title}
                className="rounded-sm border border-[#003347]/15 border-t-4 border-t-[#E97304] bg-[#F3F6F9] p-5"
              >
                <h3 className={`${heading} text-base`}>{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pathway */}
      <section className="bg-[#F3F6F9] px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className={`${heading} text-3xl md:text-4xl`}>Your path from English class to exam day</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
            Everything is under one roof, so you can move from general English to a test with the same team.
          </p>

          <ol className="mt-8 grid list-none gap-5 lg:grid-cols-3">
            {pathway.map((step, i) => (
              <li
                key={step.title}
                className="flex flex-col rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white p-5 sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 place-items-center rounded-sm bg-[#003347] text-sm font-semibold text-white"
                >
                  {i + 1}
                </span>
                <h3 className={`${heading} mt-4 text-lg`}>{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
                {step.links && (
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 pt-1">
                    {step.links.map((l) => (
                      <Link
                        key={l.href + l.label}
                        href={l.href}
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#003347] underline decoration-[#E97304] decoration-2 underline-offset-4 hover:bg-[#E97304]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347]"
                      >
                        {l.label}
                        <HiArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                        />
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t-4 border-[#E97304] bg-[#003347] px-4 py-10 text-white sm:px-6 md:py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-hero-display)] text-2xl font-bold tracking-tight md:text-3xl">
              Ready to build your English?
            </h2>
            <p className="mt-2 max-w-[60ch] text-white/80">
              Contact us for current class schedules and placement information. Visit us at Komora Centre, 4th Floor,
              Rooms 413 &amp; 415, Eldoret.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-[#E97304] px-7 py-3 text-base font-semibold text-[#003347] transition-colors hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Enroll now
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm border border-white/40 px-7 py-3 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#003347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
