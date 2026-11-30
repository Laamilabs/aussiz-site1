import { FaBookOpen, FaCertificate, FaGlobeAfrica, FaRegCalendarCheck } from "react-icons/fa";
import { body, display } from "../fonts";

const highlights = [
  { icon: <FaBookOpen />, title: "IELTS preparation", detail: "Focused support for Academic and General Training." },
  { icon: <FaCertificate />, title: "Official test centre", detail: "British Council IELTS examinations in Eldoret." },
  { icon: <FaRegCalendarCheck />, title: "Choose an exam date", detail: "View dates published by our team and request a booking online." },
  { icon: <FaGlobeAfrica />, title: "Based in Eldoret", detail: "Visit Aussiz Education & Training at Komora Centre." },
];

export default function StatsSection() {
  return (
    <section
      className={`${display.variable} ${body.variable} bg-[#F3F6F9] px-4 py-10 font-[family-name:var(--font-hero-body)] sm:px-6 md:py-14`}
    >
      {/* One connected strip: hairline dividers come from the 1px grid gap */}
      <ul className="mx-auto grid max-w-7xl list-none gap-px overflow-hidden rounded-sm border-t-4 border-[#003347] bg-[#003347]/15 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <li key={item.title} className="flex items-start gap-4 bg-white p-5 sm:p-6">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#003347] text-lg text-[#E97304]"
            >
              {item.icon}
            </span>
            <div>
              <h2 className="font-[family-name:var(--font-hero-display)] text-base font-bold leading-snug tracking-tight text-[#003347]">
                {item.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
