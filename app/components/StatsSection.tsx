import type { ReactNode } from "react";
import { FaBookOpen, FaCertificate, FaMapMarkerAlt, FaStar } from "react-icons/fa";
import { body, display } from "../fonts";

const facts: { icon: ReactNode; title: string; detail: string; href?: string }[] = [
  {
    icon: <FaCertificate />,
    title: "Official IELTS test centre",
    detail: "British Council examinations in Eldoret.",
  },
  {
    icon: <FaBookOpen />,
    title: "Training for your next step",
    detail: "IELTS, PTE, German A1–B2, English, caregiving, nursing aide and computer skills.",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Visit us in Eldoret",
    detail: "Komora Centre, 4th Floor, Rooms 413 & 415.",
    href: "https://maps.app.goo.gl/e8VdHBTcAyKTXRcD8",
  },
];

export default function StatsSection() {
  return (
    <section className={`${display.variable} ${body.variable} bg-[#F3F6F9] px-4 py-12 font-[family-name:var(--font-hero-body)] sm:px-6 md:py-16`}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 max-w-2xl">
          <p className="mb-2 text-sm font-semibold text-slate-600">Aussiz Education &amp; Training</p>
          <h2 className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">Trusted testing and training in Eldoret</h2>
        </div>

        <ul className="grid list-none gap-px overflow-hidden rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-[#003347]/15 sm:grid-cols-2 lg:grid-cols-4">
          <li className="bg-white p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-hero-display)] text-4xl font-bold leading-none tracking-tight text-[#003347]">4.6</p>
                <p className="mt-2 text-sm font-semibold text-slate-700">Google rating</p>
              </div>
              <FaStar aria-hidden="true" className="mt-1 text-xl text-[#E97304]" />
            </div>
            <div className="mt-2 text-sm text-slate-600">
              <span className="sr-only">Rating: </span>4.6 out of 5 on Google
            </div>
            <a href="https://maps.app.goo.gl/e8VdHBTcAyKTXRcD8" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-[#003347] underline decoration-[#E97304] decoration-2 underline-offset-4 hover:bg-[#E97304]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347]">See Google reviews</a>
          </li>

          {facts.map((fact) => {
            const content = (
              <>
                <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#003347] text-[#E97304]">{fact.icon}</span>
                <div>
                  <h3 className="font-[family-name:var(--font-hero-display)] text-base font-bold leading-snug tracking-tight text-[#003347]">{fact.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{fact.detail}</p>
                  {fact.href && <span className="mt-3 inline-block text-sm font-semibold text-[#003347] underline decoration-[#E97304] decoration-2 underline-offset-4">Get directions <span aria-hidden="true">→</span></span>}
                </div>
              </>
            );

            return (
              <li key={fact.title} className="bg-white">
                {fact.href ? (
                  <a href={fact.href} target="_blank" rel="noopener noreferrer" className="flex h-full items-start gap-4 p-5 transition-colors hover:bg-[#F3F6F9] focus-visible:outline-2 focus-visible:outline-[#003347] sm:p-6">{content}</a>
                ) : (
                  <div className="flex h-full items-start gap-4 p-5 sm:p-6">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
