import Link from "next/link";
import Image from "next/image";
import { ui, uiDisplay as display } from "../fonts";

// Same pairing as the navbar so the page reads as one system
export default function CTASection() {
  return (
    <section
      className={`${ui.className} px-4 sm:px-6 py-16 bg-white  transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="overflow-hidden rounded-sm bg-[#003347]    border  border-white/10 lg:grid lg:grid-cols-[1.1fr_1fr]">
          {/* Content */}
          <div className="px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 flex flex-col justify-center">
            <h2
              className={`${display.className} text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-white max-w-xl`}
            >
              Ready to take the next step?
            </h2>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/75 max-w-lg">
              Book your IELTS test or enrol in a language course today. Our
              certified instructors will help you reach your target score.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/programs/ielts-booking"
                className="inline-flex items-center justify-center h-12 px-7 rounded-sm bg-[#E97304] hover:bg-[#c96103] text-white font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book IELTS test
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center h-12 px-7 rounded-sm border border-white/40 text-white font-semibold hover:bg-white hover:text-[#003347] hover:border-white transition-colors duration-200 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-white"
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
