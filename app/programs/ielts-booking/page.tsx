import Hero from "../../components/Hero";
import ExamCalendar from "./ExamCalendar";
import { getExamDates, getProgramImage } from "../../lib/sanity";
import { body, display } from "../../fonts";
import { createPageMetadata } from "../../seo";

export const metadata = createPageMetadata({
  title: "Book IELTS test in Eldoret | Official test centre",
  description: "View available British Council IELTS exam dates at the Aussiz test centre in Eldoret and send a booking request.",
  path: "/programs/ielts-booking",
});

const information = [
  {
    title: "Test dates",
    content: "Dates highlighted in the calendar are currently available. Select a date to send a booking request. Availability is managed by our team and your exam is confirmed only after we contact you.",
  },
  {
    title: "Fee structure",
    content: "IELTS fees vary by test type (Academic or General Training). Contact us for the current fee schedule, payment methods, and any applicable discounts for early registration.",
  },
  {
    title: "Test day guidelines",
    items: [
      "Arrive at Komora Centre, 4th Floor, Eldoret at least 30 minutes early",
      "Bring valid government-issued photo ID",
      "Mechanical pencils, pens and dictionaries are not allowed",
      "Digital wristwatches are not permitted; clocks are provided",
    ],
  },
  {
    title: "Results",
    content: "Results are available online 13 calendar days after the test. You will receive a Test Report Form (TRF) by mail and can send additional copies to receiving organisations.",
  },
];

export default async function IELTSBookingPage() {
  const [dates, backgroundImage] = await Promise.all([
    getExamDates(),
    getProgramImage("ielts-booking"),
  ]);

  return (
    <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-hero-body)] [color-scheme:light]`}>
      <Hero
        backgroundImage={backgroundImage}
        title="Book your IELTS test"
        subtitle="Choose an available exam date and send us a request. Our team will contact you to complete your IELTS registration."
        ctaPrimary={{ label: "View available dates", href: "#exam-dates" }}
        ctaSecondary={{ label: "Learn more", href: "/programs/ielts" }}
      />

      <section id="exam-dates" aria-labelledby="dates-heading" className="scroll-mt-24 bg-[#F3F6F9] px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <p className="mb-2 text-sm font-semibold text-slate-600">IELTS booking</p>
            <h2 id="dates-heading" className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">Choose an exam date</h2>
            <p className="mt-3 leading-relaxed text-slate-600">Select an available date to start a booking request. Your place is confirmed only after our team contacts you.</p>
          </div>
          <ExamCalendar dates={dates} />
        </div>
      </section>

      <section aria-labelledby="information-heading" className="bg-white px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <p className="mb-2 text-sm font-semibold text-slate-600">Before you book</p>
            <h2 id="information-heading" className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">Test information</h2>
          </div>
          <div className="grid gap-0 border-y border-[#003347]/15 md:grid-cols-2 md:divide-x md:divide-[#003347]/15">
            {information.map((item, index) => (
              <article key={item.title} className={`border-t-4 border-[#003347] px-5 py-6 sm:px-7 ${index > 1 ? "md:border-t-0 md:border-b-0" : ""} ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                <h3 className="mb-3 font-[family-name:var(--font-hero-display)] text-xl font-bold tracking-tight text-[#003347]">{item.title}</h3>
                {item.content && <p className="leading-relaxed text-slate-600">{item.content}</p>}
                {item.items && <ul className="space-y-2 text-slate-600">{item.items.map((line) => <li key={line} className="flex gap-3 leading-relaxed"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E97304]" />{line}</li>)}</ul>}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
