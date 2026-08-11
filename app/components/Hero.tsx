import Link from "next/link";

interface HeroProps {
  title: string;
  subtitle: string;
  backgroundImage?: string;
  ctaPrimary?: {
    label: string;
    href: string;
  };
  ctaSecondary?: {
    label: string;
    href: string;
  };
}

export default function Hero({
  title,
  subtitle,
  backgroundImage = "/class.jpg",
  ctaPrimary,
  ctaSecondary,
}: HeroProps) {
  return (
    <section className="relative fira-sans-regular text-white py-24 md:py-32 px-6">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src={backgroundImage}
          alt={title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#52658C]/95 via-[#52658C]/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 items-center">
        <div className="text-left">
          <h1 className="fira-sans-bold text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
            {title}
          </h1>

          <p className="fira-sans-regular text-lg md:text-xl text-blue-100/90 mb-10 max-w-xl">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-start items-start">
            {ctaPrimary && (
              <Link
                href={ctaPrimary.href}
                className="inline-block bg-[#E97304] hover:bg-[#DB7A11] text-white font-semibold px-10 py-3 rounded-full transition-colors text-center fira-sans-medium"
              >
                {ctaPrimary.label}
              </Link>
            )}

            {ctaSecondary && (
              <Link
                href={ctaSecondary.href}
                className="inline-block border-2 border-white text-white hover:bg-white hover:text-[#003347] font-semibold px-10 py-3 rounded-full transition-colors text-center fira-sans-medium"
              >
                {ctaSecondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}