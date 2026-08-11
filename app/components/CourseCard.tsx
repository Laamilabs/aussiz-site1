import Link from "next/link";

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
  badge = "INTAKE OPEN",
  level,
  detail1,
  detail2,
  price,
  href,
  startHref,
}: CourseCardProps) {
  return (
    <div className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image Container */}
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {badge && (
          <div className="absolute top-3 left-0">
            <div
              className="flex items-center gap-1 bg-white py-1 pl-3 pr-4 text-xs font-semibold text-[#52658C] shadow-sm"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% 65%, calc(100% - 8px) 100%, 0 100%)",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.627 48.627 0 0 1 12 20.904a48.627 48.627 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                />
              </svg>
              <span>{badge}</span>
            </div>
          </div>
        )}
      </div>

      {/* Level strip */}
      <div className="flex items-center gap-2 bg-[#52658C]/10 px-4 py-1 text-xs font-semibold text-[#52658C]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="h-4 w-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
          />
        </svg>
        <span>{level}</span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        <p className="mb-1 text-xs uppercase tracking-wider text-gray-500 font-medium">
          {category}
        </p>
        <h3 className="mb-2 min-h-[2.5rem] text-base font-bold leading-tight text-[#003347]">
          {title}
        </h3>

        {/* Pricing Display */}
        <div className="mb-3 rounded-xs bg-[#52658C]/95 px-2.5 py-1.5 text-xs font-semibold text-[#ffca98] border border-[#52658C]">
          Price: {price}
        </div>

        {/* Course Duration & Format Details */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-4 w-4 text-[#52658C]"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            <span>{detail1}</span>
          </div>

          <div className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-4 w-4 text-[#52658C]"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.627 48.627 0 0 1 12 20.904a48.627 48.627 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
              />
            </svg>
            <span>{detail2}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto flex items-center gap-3">
          <Link
            href={href}
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#52658C]"
          >
            More Info
          </Link>
          <Link
            href={startHref ?? href}
            className="flex-1 rounded-lg bg-[#E97304] px-3 py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-[#DB7A11] focus:outline-none focus:ring-2 focus:ring-[#E97304]"
          >
            Start Learning
          </Link>
        </div>
      </div>
    </div>
  );
}