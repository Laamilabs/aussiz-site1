import Link from "next/link";
import { FaChartBar, FaRegClock, FaGraduationCap } from "react-icons/fa";
import { body, display } from "../fonts";

interface CourseCardProps {
  title: string;
  category: string;
  image: string;
  badge?: string;
  level: string;
  detail1: string;
  detail2: string;
  price: string;
  href: string;
  startHref?: string;
}

export default function CourseCard({
  title,
  category,
  image,
  badge = "Intake open",
  level,
  detail1,
  detail2,
  price,
  href,
  startHref,
}: CourseCardProps) {
  const meta = [
    { icon: <FaChartBar />, text: level },
    { icon: <FaRegClock />, text: detail1 },
    { icon: <FaGraduationCap />, text: detail2 },
  ];

  return (
    <article
      className={`${display.variable} ${body.variable} flex h-full w-full flex-col overflow-hidden rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white font-[family-name:var(--font-hero-body)] transition-colors hover:border-[#003347]/40 hover:border-t-[#003347]`}
    >
      {/* Image */}
      <div className="relative">
        <img
          src={image}
          alt=""
          loading="lazy"
          className="h-44 w-full object-cover"
        />

        {badge && (
          <span className="absolute left-3 top-3 rounded-sm bg-[#E97304] px-2.5 py-1 text-xs font-semibold text-[#003347]">
            {badge}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-xs font-medium text-slate-500">{category}</p>
        <h3 className="mt-1 min-h-[2.75rem] font-[family-name:var(--font-hero-display)] text-lg font-bold leading-snug tracking-tight text-[#003347]">
          {title}
        </h3>

        {/* Level, duration and format */}
        <ul className="mt-4 space-y-2 text-sm text-slate-600">
          {meta.map((item, i) => (
            <li key={i} className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-[#003347]/8 text-xs text-[#003347]"
              >
                {item.icon}
              </span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>

        {/* Price */}
        <div className="mt-5 flex items-baseline justify-between gap-3 border-t border-[#003347]/15 pt-4">
          <span className="text-xs font-medium text-slate-500">Fee</span>
          <span className="font-[family-name:var(--font-hero-display)] text-base font-bold text-[#003347]">
            {price}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2.5">
          <Link
            href={href}
            className="flex-1 rounded-sm border border-[#003347]/30 px-3 py-2.5 text-center text-sm font-semibold text-[#003347] transition-colors hover:border-[#003347] hover:bg-[#003347] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347]"
          >
            More info
          </Link>
          <Link
            href={startHref ?? href}
            className="flex-1 rounded-sm bg-[#E97304] px-3 py-2.5 text-center text-sm font-semibold text-[#003347] transition-colors hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347]"
          >
            Start learning
          </Link>
        </div>
      </div>
    </article>
  );
}
