import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaEnvelope, FaRegClock } from "react-icons/fa";
import { Schibsted_Grotesk, Public_Sans } from "next/font/google";
import BookingForm from "../components/BookingForm";
import { createPageMetadata } from "../seo";

const display = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-hero-display",
  display: "swap",
});

const body = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hero-body",
  display: "swap",
});

export const metadata = createPageMetadata({
  title: "Contact Aussiz Education in Eldoret and Kitale",
  description: "Visit or contact Aussiz Education & Training in Eldoret or Kitale for IELTS, PTE, German, English and other training programmes.",
  path: "/contact",
});

const hours = [
  { days: "Monday to Friday", time: "8:00 AM – 5:30 PM" },
  { days: "Saturday", time: "9:00 AM – 1:00 PM" },
];

const iconTile =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#003347] text-lg text-[#E97304]";
const link =
  "font-semibold text-[#003347] underline decoration-[#E97304] decoration-2 underline-offset-4 hover:bg-[#E97304]/15";

export default function ContactPage() {
  return (
    <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-hero-body)] [color-scheme:light]`}>
      {/* Header */}
      <section className="border-b-4 border-[#E97304] bg-[#003347] px-4 py-12 text-white sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-[family-name:var(--font-hero-display)] text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            Contact us
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-white/80 sm:text-lg">
            Visit our Eldoret centre or Kitale branch, or send us an inquiry and our team will help you choose the next step.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#booking-form"
              className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#E97304] px-7 py-3 text-base font-semibold text-[#003347] transition-colors hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FaEnvelope aria-hidden="true" className="h-4 w-4" />
              Send an inquiry
            </a>
            <a
              href="https://maps.app.goo.gl/e8VdHBTcAyKTXRcD8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-sm border border-white/40 px-7 py-3 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#003347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FaMapMarkerAlt aria-hidden="true" className="h-4 w-4" />
              Get directions to Eldoret
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F6F9] px-4 py-10 sm:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Booking comes first in the document and on mobile; details lead on wide screens. */}
          <div id="booking-form" className="order-1 scroll-mt-24 lg:order-2">
            <h2 className="font-[family-name:var(--font-hero-display)] text-2xl font-bold tracking-tight text-[#003347]">
              Book an appointment
            </h2>
            <p className="mb-6 mt-2 max-w-[52ch] leading-relaxed text-slate-600">
              Tell us what you would like to study and when you can come in, and our team will get back to you.
            </p>
            <BookingForm />
          </div>

          {/* Visit */}
          <div className="order-2 rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white p-6 sm:p-8 lg:order-1">
            <h2 className="font-[family-name:var(--font-hero-display)] text-2xl font-bold tracking-tight text-[#003347]">
              Visit our centres
            </h2>

            <ul className="mt-6 space-y-6 text-slate-700">
              <li className="flex items-start gap-4">
                <span aria-hidden="true" className={iconTile}>
                  <FaMapMarkerAlt />
                </span>
                <address id="eldoret-centre" className="not-italic">
                  <p className="font-semibold text-[#003347]">Eldoret centre · Komora Centre</p>
                  <p className="text-sm leading-relaxed">4th Floor, Rooms 413 &amp; 415</p>
                  <p className="text-sm leading-relaxed">Eldoret, Kenya</p>
                </address>
              </li>

              <li className="flex items-start gap-4">
                <span aria-hidden="true" className={iconTile}>
                  <FaMapMarkerAlt />
                </span>
                <address id="kitale-branch" className="not-italic">
                  <p className="font-semibold text-[#003347]">Kitale branch</p>
                  <p className="text-sm leading-relaxed">Teryet Business Center, Room 28</p>
                  <p className="text-sm leading-relaxed">Kitale, Kenya</p>
                </address>
              </li>

              <li className="flex items-start gap-4">
                <span aria-hidden="true" className={iconTile}>
                  <FaPhoneAlt />
                </span>
                <div>
                  <p className="font-semibold text-[#003347]">Call or WhatsApp</p>
                  <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    <a href="tel:+254748822787" className={link}>+254 748 822 787</a>
                    <a href="tel:+254725990232" className={link}>+254 725 990 232</a>
                  </p>
                  <a
                    href="https://wa.me/254725990232"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-sm border border-[#003347]/25 px-3.5 py-2 text-sm font-semibold text-[#003347] transition-colors hover:border-[#003347] hover:bg-[#003347] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347]"
                  >
                    <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
                    Message on WhatsApp
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span aria-hidden="true" className={iconTile}>
                  <FaEnvelope />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-[#003347]">Email</p>
                  <a href="mailto:info@aussizeducationandtraining.net" className={`${link} break-all text-sm`}>
                    info@aussizeducationandtraining.net
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span aria-hidden="true" className={iconTile}>
                  <FaRegClock />
                </span>
                <div className="flex-1">
              <p className="font-semibold text-[#003347]">Eldoret business hours</p>
                  <dl className="mt-2 divide-y divide-[#003347]/10 border-y border-[#003347]/10 text-sm">
                    {hours.map((h) => (
                      <div key={h.days} className="flex justify-between gap-4 py-2">
                        <dt className="text-slate-600">{h.days}</dt>
                        <dd className="font-medium text-[#003347]">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            </ul>

            <div className="mt-8 overflow-hidden rounded-sm border border-[#003347]/15">
              <iframe
                title="Map for Aussiz Education & Training's Eldoret centre"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31917.24403598631!2d35.235135474316394!3d0.5176198000000267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17810179667d6d9f%3A0x4ee051166531a269!2sAussiz%20Education%20%26%20Training!5e0!3m2!1sen!2ske!4v1796116111424!5m2!1sen!2ske"
                width="100%"
                height="360"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
