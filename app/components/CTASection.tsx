import Link from "next/link";

export default function CTASection() {
  return (
    <section className="p-6 bg-white dark:bg-[#003347] transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-20 rounded-2xl shadow-xl overflow-hidden lg:grid lg:grid-cols-2 lg:gap-4 bg-[#52658C]">
          
          {/* Content Block */}
          <div className="pt-10 pb-12 px-6 sm:pt-16 sm:px-8 lg:py-16 lg:pr-0">
            <div className="lg:self-center text-left">
              <h2 className="text-3xl leading-9 font-extrabold text-white sm:text-4xl sm:leading-10">
                <span className="block">Ready to Take the Next Step?</span>
              </h2>
              
              <p className="mt-4 text-base leading-6 text-blue-100/90 max-w-xl">
                Book your IELTS test or enroll in a language course today. Our certified instructors are here to help you achieve your target score!
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/languages/ielts-booking"
                  className="bg-[#E97304] hover:bg-[#DB7A11] text-white font-semibold px-8 py-3 rounded-full shadow transition-colors duration-150 ease-in-out inline-block text-center"
                >
                  Book IELTS Test
                </Link>

                <Link
                  href="/contact"
                  className="border-2 border-white text-white hover:bg-white hover:text-[#003347] font-semibold px-8 py-3 rounded-full transition-colors duration-150 ease-in-out inline-block text-center"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          {/* Overlapping Image Container */}
          <div className="relative pb-3/5 -mt-6 md:pb-1/2 min-h-[280px] lg:min-h-full">
            <img
              className="absolute inset-0 w-full h-full transform translate-x-6 translate-y-6 rounded-tl-xl object-cover object-left-top sm:translate-x-10 lg:translate-y-16 shadow-2xl"
              src="/programs/complab1.png"
              alt="IELTS Achievement Cup"
            />
          </div>
        </div>
      </div>
    </section>
  );
}