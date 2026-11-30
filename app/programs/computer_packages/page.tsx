import Link from "next/link";
import {
  FaLaptop,
  FaRegClock,
  FaCheckCircle,
  FaDesktop,
  FaFileWord,
  FaFileExcel,
  FaFilePowerpoint,
  FaGlobe,
  FaRobot,
  FaPaintBrush,
  FaShieldAlt,
} from "react-icons/fa";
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
  title: "Computer packages course in Eldoret",
  description: "Learn computer fundamentals, Microsoft Word, Excel, PowerPoint, Canva, AI productivity tools and cybersecurity in a practical 3 to 4 week course in Eldoret.",
  path: "/programs/computer_packages",
});

const facts = [
  { icon: <FaLaptop />, label: "Course", value: "Essential Computer Packages" },
  { icon: <FaRegClock />, label: "Duration", value: "3 – 4 weeks" },
  { icon: <FaCheckCircle />, label: "Requirements and prerequisites", value: "None" },
];

const modules = [
  {
    icon: <FaDesktop />,
    title: "Computer Fundamentals",
    text: "Understand computer hardware, software, operating systems, file management, maintenance, troubleshooting, and basic ICT concepts.",
    first: true,
  },
  {
    icon: <FaFileWord />,
    title: "Microsoft Word",
    text: "Create and format professional reports, business letters, CVs and other documents using styles, tables, images, mail merge, references, headers, footers, and collaborative editing tools.",
  },
  {
    icon: <FaFileExcel />,
    title: "Microsoft Excel",
    text: "Work with spreadsheets, formulas, functions, charts, tables, data validation, conditional formatting, Pivot Tables, budgets, payroll, sales analysis, inventory management, and dashboards.",
  },
  {
    icon: <FaFilePowerpoint />,
    title: "Microsoft PowerPoint",
    text: "Create professional and visually engaging presentations using layouts, themes, SmartArt, charts, icons, multimedia, animations, infographics, and presentation design principles.",
  },
  {
    icon: <FaGlobe />,
    title: "Internet & Digital Communication",
    text: "Use search engines, cloud platforms, Google Workspace, Gmail, Microsoft Outlook, Zoom, Microsoft Teams, Google Meet, and professional social media platforms effectively.",
  },
  {
    icon: <FaRobot />,
    title: "AI Productivity Tools",
    text: "Learn practical AI skills including prompt engineering, AI-assisted writing, research, document summarization, CV creation, Excel assistance, presentation generation, image creation, and responsible use of AI.",
  },
  {
    icon: <FaPaintBrush />,
    title: "Graphic Design with Canva",
    text: "Learn design fundamentals, layouts, typography, branding, colour theory, and Canva tools, and create flyers, posters, business cards, brochures, certificates, invitations, and social media graphics.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Cybersecurity & Digital Literacy",
    text: "Develop safe digital habits through password security, Multi-Factor Authentication, phishing and scam awareness, privacy protection, secure browsing, malware awareness, and responsible digital citizenship.",
  },
];

const projects = [
  "Professional reports",
  "CVs and business letters",
  "Payroll sheets",
  "Budgets",
  "Sales reports",
  "Inventory systems",
  "Presentations",
  "Marketing materials",
  "AI-assisted content",
  "Digital security activities",
];

const outcomes = [
  "Use computers confidently",
  "Create professional documents and spreadsheets",
  "Develop engaging presentations and graphics",
  "Communicate effectively online",
  "Use modern AI productivity tools",
  "Apply essential cybersecurity practices in school, business, and workplace environments",
];

const heading = "font-[family-name:var(--font-hero-display)] font-bold tracking-tight text-[#003347]";

export default async function ComputerPackagesPage() {
  const backgroundImage = await getProgramImage("computer-packages");

  return (
    <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-hero-body)] [color-scheme:light]`}>
      <Hero
        title="Essential Computer Packages"
        subtitle="A practical, comprehensive digital skills programme that gives you the computer knowledge and workplace skills needed for school, business, office work, and everyday digital activities."
        backgroundImage={backgroundImage}
        ctaPrimary={{ label: "Enroll now", href: "/contact" }}
        ctaSecondary={{ label: "Talk to us", href: "/contact" }}
      />

      {/* Key facts */}
      <section className="bg-[#F3F6F9] px-4 py-10 sm:px-6 md:py-14">
        <ul className="mx-auto grid max-w-7xl list-none gap-px overflow-hidden rounded-sm border-t-4 border-[#003347] bg-[#003347]/15 sm:grid-cols-3">
          {facts.map((fact) => (
            <li key={fact.label} className="flex items-start gap-4 bg-white p-5 sm:p-6">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#003347] text-lg text-[#E97304]"
              >
                {fact.icon}
              </span>
              <div>
                <p className="text-xs font-medium text-slate-500">{fact.label}</p>
                <p className="mt-0.5 font-[family-name:var(--font-hero-display)] text-lg font-bold leading-snug tracking-tight text-[#003347]">
                  {fact.value}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* About */}
      <section className="bg-white px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-5 lg:gap-14">
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold text-slate-500">About this course</p>
            <h2 className={`${heading} mt-2 text-3xl md:text-4xl`}>Computer Packages &amp; Digital Skills</h2>
          </div>
          <div className="space-y-4 leading-relaxed text-slate-700 lg:col-span-3">
            <p>
              This Computer Packages course is a practical, comprehensive digital skills program designed to equip
              learners with the computer knowledge and workplace skills needed for school, business, office work, and
              everyday digital activities.
            </p>
            <p>
              The course begins with Computer Fundamentals, covering computer concepts, hardware and software, Windows
              operating systems, file management, system maintenance, troubleshooting, and responsible computer use.
            </p>
          </div>
        </div>
      </section>

      {/* What you will learn */}
      <section className="bg-[#F3F6F9] px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className={`${heading} text-3xl md:text-4xl`}>What you will learn</h2>

          <ol className="mt-8 grid list-none gap-5 md:grid-cols-2">
            {modules.map((m, i) => (
              <li
                key={m.title}
                className="flex gap-4 rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white p-5 sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#003347] text-lg text-[#E97304]"
                >
                  {m.icon}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-xs font-semibold text-slate-500">Module {i + 1}</span>
                    {m.first && (
                      <span className="rounded-sm bg-[#E97304] px-2 py-0.5 text-xs font-semibold text-[#003347]">
                        Where the course begins
                      </span>
                    )}
                  </div>
                  <h3 className={`${heading} mt-1 text-lg`}>{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects + outcomes */}
      <section className="bg-white px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className={`${heading} text-3xl md:text-4xl`}>Practical skills &amp; projects</h2>
            <p className="mt-5 leading-relaxed text-slate-700">
              The course is strongly practical and enables learners to apply their knowledge through real-world
              projects such as:
            </p>
            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {projects.map((p) => (
                <li key={p} className="flex items-start gap-3 text-slate-700">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-[#E97304]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="self-start rounded-sm border-t-4 border-[#E97304] bg-[#003347] p-6 text-white sm:p-8">
            <h3 className="font-[family-name:var(--font-hero-display)] text-xl font-bold tracking-tight">
              By the end of the course, you should be able to
            </h3>
            <ul className="mt-5 space-y-3.5">
              {outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 text-white/85">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-[#E97304]" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t-4 border-[#E97304] bg-[#003347] px-4 py-10 text-white sm:px-6 md:py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-hero-display)] text-2xl font-bold tracking-tight md:text-3xl">
              Start Essential Computer Packages
            </h2>
            <p className="mt-2 text-white/80">3 – 4 weeks. No prerequisites.</p>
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
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
