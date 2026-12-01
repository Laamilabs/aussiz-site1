import Link from "next/link";
import Image from "next/image";
import { ui, uiDisplay as display } from "../fonts";

// Same pairing as the navbar so the page reads as one system
export default function CTASection() {
  return (
    <section
      className={`${ui.className} [color-scheme:light] bg-white px-4 py-12 transition-colors duration-300 sm:px-6 md:py-16`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid overflow-hidden rounded-sm border border-[#003347]/15 border-t-4 border-t-[#E97304] bg-[#003347] lg:grid-cols-[1.1fr_1fr]">
          {/* Content */}
          <div className="px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 flex flex-col justify-center">
            <h2
              className={`${display.className} text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-white max-w-xl`}
            >
              Ready to take the next step?
            </h2>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/75 max-w-lg">
              Book an IELTS test or enrol in a language course today. Our
              certified instructors will help you reach your target score.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/programs/ielts-booking"
                className="inline-flex h-12 items-center justify-center rounded-sm bg-[#E97304] px-7 font-semibold text-[#003347] transition-colors duration-200 hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book IELTS test
              </Link>

              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-sm border border-white/40 px-7 font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#003347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact us
              </Link>
            </div>
          </div>

          {/* Image: flush to the card edge, with an orange edge where it meets the content */}
          <div className="relative h-64 sm:h-80 lg:h-auto border-t-4 lg:border-t-0 lg:border-l-4 border-[#E97304]">
            <Image
              src="/programs/complab1.png"
              alt="Computer lab at Aussiz Education & Training"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
