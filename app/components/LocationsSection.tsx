import Link from "next/link";
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { body, display } from "../fonts";

const locations: {
  name: string;
  address: string[];
  phone: string;
  phoneHref: string;
  secondaryPhone?: string;
  secondaryPhoneHref?: string;
  mapHref: string;
  mapLabel: string;
}[] = [
  {
    name: "Eldoret centre",
    address: ["Komora Centre, 4th Floor", "Rooms 413 & 415", "Eldoret, Kenya"],
    phone: "+254 725 990 232",
    phoneHref: "tel:+254725990232",
    mapHref: "https://maps.app.goo.gl/e8VdHBTcAyKTXRcD8",
    mapLabel: "Get directions to Eldoret",
  },
  {
    name: "Kitale branch",
    address: ["Teryet Business Center, Room 28", "Kitale, Kenya"],
    phone: "+254 748 822 787",
    phoneHref: "tel:+254748822787",
    secondaryPhone: "+254 725 990 232",
    secondaryPhoneHref: "tel:+254725990232",
    mapHref: "https://www.google.com/maps/search/?api=1&query=Teryet+Business+Center+Room+28+Kitale",
    mapLabel: "Find Teryet Business Center",
  },
];

export default function LocationsSection() {
  return (
    <section id="locations" aria-labelledby="home-locations-heading" className={`${display.variable} ${body.variable} [color-scheme:light] bg-white px-4 py-12 font-[family-name:var(--font-hero-body)] sm:px-6 md:py-16`}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-sm font-semibold text-slate-600">Visit us</p>
          <h2 id="home-locations-heading" className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">Two centres, one team</h2>
          <p className="mt-3 leading-relaxed text-slate-600">Find Aussiz Education &amp; Training in Eldoret or visit our Kitale branch.</p>
        </div>

        <div className="grid gap-0 border-y border-[#003347]/15 sm:grid-cols-2 sm:divide-x sm:divide-[#003347]/15">
          {locations.map((location) => (
            <article key={location.name} className="border-t-4 border-[#003347] px-5 py-6 sm:px-7">
              <h3 className="font-[family-name:var(--font-hero-display)] text-xl font-bold tracking-tight text-[#003347]">{location.name}</h3>
              <address className="mt-4 flex items-start gap-3 not-italic text-slate-600">
                <FaMapMarkerAlt aria-hidden="true" className="mt-1 shrink-0 text-[#003347]" />
                <span>{location.address.map((line) => <span key={line} className="block leading-relaxed">{line}</span>)}</span>
              </address>
              <div className="mt-4 flex items-start gap-3 text-slate-600">
                <FaPhoneAlt aria-hidden="true" className="mt-1 shrink-0 text-[#003347]" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <a href={location.phoneHref} className="font-semibold text-[#003347] underline decoration-[#E97304] decoration-2 underline-offset-4">{location.phone}</a>
                  {location.secondaryPhone && <a href={location.secondaryPhoneHref} className="font-semibold text-[#003347] underline decoration-[#E97304] decoration-2 underline-offset-4">{location.secondaryPhone}</a>}
                </div>
              </div>
              <Link href={location.mapHref} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-sm border border-[#003347]/25 px-4 py-2.5 text-sm font-semibold text-[#003347] transition-colors hover:border-[#003347] hover:bg-[#003347] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304]">
                {location.mapLabel} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
