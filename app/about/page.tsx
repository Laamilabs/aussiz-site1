import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { FaUsers, FaStar, FaHandshake, FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Schibsted_Grotesk, Public_Sans } from "next/font/google";
import Hero from "../components/Hero";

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

export const metadata = {
  title: "About Us — Aussiz Education & Training Ltd",
  description:
    "Aussiz Education & Training Ltd is an official IELTS exam centre and British Council IELTS partner in Eldoret, Kenya, with training in IELTS, PTE, German, English, healthcare and computer skills.",
};

const whyChoose = [
  "Official British Council IELTS exam centre",
  "Certified, experienced language trainers",
  "Both classroom and online learning options",
  "Fully equipped nursing skills lab for hands-on healthcare training",
  "Modern facilities at Komora Centre, Eldoret",
  "Proven track record of student success",
  "Personalised attention in small class sizes",
];

const offerings = [
  {
    group: "Test preparation",
    items: [
      {
        name: "IELTS",
        note: "Academic and General Training, computer-based, in our dedicated computer lab. All four skills, with typed and handwritten Writing practice.",
        href: "/programs/ielts",
      },
      {
        name: "PTE",
        note: "Computer-based coaching for candidates whose destination or institution prefers PTE.",
        href: "/programs/pte",
      },
    ],
  },
  {
    group: "Language",
    items: [
      {
        name: "German to B2",
        note: "A structured A1 to B2 programme built around the international German exams, with exam booking assistance.",
        href: "/programs/german",
      },
      {
        name: "English as a second language",
        note: "Speaking, listening, reading and writing for learners building general English before a test.",
        href: "/programs/english-as-a-second-language",
      },
    ],
  },
  {
    group: "Healthcare training",
    items: [
      {
        name: "Caregiving",
        note: "Taught in our fully equipped nursing skills lab, so you practise on proper equipment.",
        href: "/programs",
      },
      {
        name: "Nursing aide",
        note: "Hands-on training that gives care work employers abroad evidence of practical experience.",
        href: "/programs",
      },
    ],
  },
  {
    group: "Computer skills",
    items: [
      {
        name: "Computer packages",
        note: "Practical, employable basics from beginner to advanced.",
        href: "/programs/computer_packages",
      },
      {
        name: "Advanced computer packages",
        note: "For learners who have the fundamentals and need more. Good preparation for any computer-delivered exam.",
        href: "/programs/computer_packages",
      },
    ],
  },
];

const journeys = [
  {
    who: "A nurse heading to Germany",
    needs: ["German to B2", "A caregiving qualification", "Often an English test too"],
  },
  {
    who: "A student heading to Australia",
    needs: ["IELTS", "Computer confidence"],
  },
];

const explore = [
  { icon: <FaUsers />, title: "Our team", detail: "Meet our leadership and instructors", href: "/about/team" },
  { icon: <FaStar />, title: "Success stories", detail: "Read student testimonials and reviews", href: "/about/testimonials" },
  { icon: <FaHandshake />, title: "Partnerships", detail: "Our accreditations and affiliations", href: "/about/partnerships" },
];

const heading = "font-[family-name:var(--font-hero-display)] font-bold tracking-tight text-[#003347]";

export default function AboutPage() {
  return (
    <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-hero-body)] [color-scheme:light]`}>
      <Hero
        title="About Aussiz Education"
        subtitle="An official IELTS exam centre and British Council IELTS partner in Eldoret, Kenya, with training in languages, healthcare and computer skills under one roof."
        ctaPrimary={{ label: "Meet our team", href: "/about/team" }}
        ctaSecondary={{ label: "Read testimonials", href: "/about/testimonials" }}
      />

      {/* Mission + why choose us */}
      <section className="bg-white px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <div>
            <h2 className={`${heading} text-3xl md:text-4xl`}>Our mission</h2>
            <p className="mt-5 leading-relaxed text-slate-700">
              Aussiz Education &amp; Training Ltd exists to make international language proficiency and academic
              testing accessible to students in Eldoret and across Kenya. We are an official IELTS exam centre and a
              British Council IELTS partner, which means you can train with us and sit the exam with us, in the same
              room you practised in, rather than preparing in one place and testing somewhere unfamiliar.
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              Most people find us because they need an IELTS score. They stay because almost everything else they need
              for the journey abroad is under the same roof.
            </p>
          </div>

          <div className="rounded-sm border-t-4 border-[#E97304] bg-[#003347] p-6 text-white sm:p-8">
            <h3 className="font-[family-name:var(--font-hero-display)] text-xl font-bold tracking-tight">
              Why choose Aussiz?
            </h3>
            <ul className="mt-5 space-y-3.5">
              {whyChoose.map((item) => (
                <li key={item} className="flex items-start gap-3 text-white/85">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-[#E97304]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What you can study */}
      <section className="bg-[#F3F6F9] px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className={`${heading} text-3xl md:text-4xl`}>Everything you can study</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
            Test preparation, language, healthcare training and computer skills, taught at Komora Centre in Eldoret.
          </p>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {offerings.map((section) => (
              <div
                key={section.group}
                className="overflow-hidden rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white"
              >
                <h3 className={`${heading} px-5 pb-3 pt-5 text-xl sm:px-6`}>{section.group}</h3>
                <ul className="divide-y divide-[#003347]/10 border-t border-[#003347]/10">
                  {section.items.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="group flex items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#F3F6F9] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#003347] sm:px-6"
                      >
                        <span>
                          <span className="block font-semibold text-[#003347]">{item.name}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-slate-600">{item.note}</span>
                        </span>
                        <HiArrowRight
                          aria-hidden="true"
                          className="mt-1 h-4 w-4 shrink-0 text-[#003347] motion-safe:transition-transform motion-safe:group-hover:translate-x-1 group-hover:text-[#E97304]"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why one place works */}
      <section className="bg-white px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className={`${heading} text-3xl md:text-4xl`}>Why it works as one place</h2>
            <p className="mt-5 leading-relaxed text-slate-700">
              Most journeys abroad need more than one thing. Doing all of it in one centre means one set of teachers who
              know your file, one place to ask questions, and one team helping you book the exams at the right time.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {journeys.map((j) => (
              <div key={j.who} className="rounded-sm border border-[#003347]/15 border-t-4 border-t-[#E97304] bg-[#F3F6F9] p-5">
                <h3 className={`${heading} text-base`}>{j.who}</h3>
                <p className="mt-2 text-xs font-medium text-slate-500">Needs</p>
                <ul className="mt-2 space-y-2 text-sm text-slate-700">
                  {j.needs.map((n) => (
                    <li key={n} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#003347]" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore */}
      <section className="bg-[#F3F6F9] px-4 py-10 sm:px-6 md:py-14">
        <ul className="mx-auto grid max-w-7xl list-none gap-px overflow-hidden rounded-sm border-t-4 border-[#003347] bg-[#003347]/15 sm:grid-cols-3">
          {explore.map((item) => (
            <li key={item.title} className="bg-white">
              <Link
                href={item.href}
                className="group flex h-full items-start gap-4 p-5 transition-colors hover:bg-[#003347] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#E97304] sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#003347] text-lg text-[#E97304] transition-colors group-hover:bg-[#E97304] group-hover:text-[#003347]"
                >
                  {item.icon}
                </span>
                <span className="flex-1">
                  <span className="block font-[family-name:var(--font-hero-display)] text-base font-bold tracking-tight text-[#003347] transition-colors group-hover:text-white">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-600 transition-colors group-hover:text-white/80">
                    {item.detail}
                  </span>
                </span>
                <HiArrowRight
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-[#003347] transition-colors group-hover:text-[#E97304]"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Visit us */}
      <section className="bg-[#003347] px-4 py-12 text-white sm:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight md:text-4xl">
              Take the next step towards your goals
            </h2>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-white/80">
              Sit your IELTS at an official British Council centre in Eldoret, or talk to us about the course that
              fits your plans.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/programs/ielts-booking"
                className="inline-flex items-center justify-center rounded-sm bg-[#E97304] px-7 py-3 text-center text-base font-semibold text-[#003347] transition-colors hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book IELTS test
              </Link>
              <Link
                href="/programs"
                className="inline-flex items-center justify-center rounded-sm border border-white/40 px-7 py-3 text-center text-base font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#003347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                All courses
              </Link>
            </div>
          </div>

          <div className="rounded-sm border-t-4 border-[#E97304] bg-white/5 p-6 sm:p-8">
            <h3 className="font-(family-name:--font-hero-display) text-xl font-bold tracking-tight">Visit us</h3>
            <ul className="mt-5 space-y-5 text-white/90">
              <li className="flex items-start gap-3.5">
                <FaMapMarkerAlt aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#E97304]" />
                <address className="not-italic leading-relaxed">
                  Komora Centre, 4th Floor
                  <br />
                  Rooms 413, Eldoret, Kenya
                </address>
              </li>
              <li className="flex items-start gap-3.5">
                <FaPhoneAlt aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#E97304]" />
                <span>
                  Call or WhatsApp
                  <span className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-semibold">
                    <a href="tel:+254725990232" className="underline decoration-[#E97304] decoration-2 underline-offset-4">
                      0725 990 232
                    </a>
                    <a href="tel:+254720480750" className="underline decoration-[#E97304] decoration-2 underline-offset-4">
                      0720 480 750
                    </a>
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3.5">
                <FaEnvelope aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#E97304]" />
                <a
                  href="mailto:info@aussizeducationandtraining.net"
                  className="break-all font-semibold underline decoration-[#E97304] decoration-2 underline-offset-4"
                >
                  info@aussizeducationandtraining.net
                </a>
              </li>
            </ul>

            <a
              href="https://wa.me/254725990232"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-sm border border-white/40 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-white hover:bg-white hover:text-[#003347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}