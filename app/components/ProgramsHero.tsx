import Link from "next/link";

interface HeroProps {
  title: string;
  subtitle: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
}

export default function Hero({
  title,
  subtitle,
  ctaPrimary,
  ctaSecondary,
}: HeroProps) {
  return (
    <section className="relative min-h-[50vh] flex items-center text-white px-6 py-16 md:py-20">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/office.jpg"
          alt="Aussiz Education Office"
          className="w-full h-full object-cover object-top"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#52658C]/95 via-[#52658C]/85 to-[#52658C]/50" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          <h1 className="fira-sans-bold text-4xl sm:text-5xl md:text-5xl leading-tight mb-5">
            {title}
          </h1>

          <p className="fira-sans-regular text-lg md:text-xl text-blue-100/90 leading-relaxed mb-8">
            {subtitle}
          </p>

          {(ctaPrimary || ctaSecondary) && (
            <div className="flex flex-col sm:flex-row gap-4">
              {ctaPrimary && (
                <Link
                  href={ctaPrimary.href}
                  className="inline-block bg-[#E97304] hover:bg-[#DB7A11] text-white px-10 py-3 rounded-full transition-colors text-center fira-sans-medium"
                >
                  {ctaPrimary.label}
                </Link>
              )}

              {ctaSecondary && (
                <Link
                  href={ctaSecondary.href}
                  className="inline-block border-2 border-white text-white hover:bg-white hover:text-[#003347] px-10 py-3 rounded-full transition-colors text-center fira-sans-medium"
                >
                  {ctaSecondary.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}