import Link from "next/link";
import { body, display } from "../fonts";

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
    <section
      className={`${display.variable} ${body.variable} relative isolate overflow-hidden bg-[#003347] text-white font-[family-name:var(--font-hero-body)]`}
    >
      {/* Background photo: stays clearly visible, only dimmed slightly */}
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[#003347]/40 md:bg-transparent" />

      <div className="mx-auto flex min-h-[28rem] max-w-7xl items-center px-4 py-12 sm:px-6 md:min-h-[34rem] md:py-20 lg:min-h-[38rem]">
        {/* Solid content panel: sharp corners, orange top rule */}
        <div className="w-full max-w-2xl rounded-sm border-t-4 border-[#E97304] bg-[#003347]/95 p-6 shadow-2xl shadow-black/30 sm:p-10 md:p-12">
          <h1 className="font-[family-name:var(--font-hero-display)] text-3xl font-bold leading-[1.1] tracking-tight text-balance sm:text-4xl md:text-5xl">
            {title}
          </h1>

          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-white/80 sm:text-lg">
            {subtitle}
          </p>

          {(ctaPrimary || ctaSecondary) && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {ctaPrimary && (
                <Link
                  href={ctaPrimary.href}
                  className="inline-flex items-center justify-center rounded-sm bg-[#E97304] px-7 py-3 text-center text-base font-semibold text-[#003347] transition-colors hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {ctaPrimary.label}
                </Link>
              )}

              {ctaSecondary && (
                <Link
                  href={ctaSecondary.href}
                  className="inline-flex items-center justify-center rounded-sm border border-white/40 px-7 py-3 text-center text-base font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#003347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
