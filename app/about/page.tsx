import Hero from "../components/Hero";
import Link from "next/link";

export const metadata = {
  title: "About Us — Aussiz Education & Training Ltd",
  description: "Learn about Aussiz Education & Training Ltd, our mission, team, and partnerships in Eldoret, Kenya.",
};

export default function AboutPage() {
  return (
    <div>
      <Hero
        title="About Aussiz Education"
        subtitle="We are a trusted training centre in Eldoret, Kenya, dedicated to helping students achieve their international language and academic goals."
        ctaPrimary={{ label: "Meet Our Team", href: "/about/team" }}
        ctaSecondary={{ label: "Read Testimonials", href: "/about/testimonials" }}
      />

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-2xl font-bold text-baltic-blue mb-4">
                Our Mission
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Aussiz Education &amp; Training Ltd exists to make international
                language proficiency and academic testing accessible to students
                in Eldoret and across Kenya. We provide high-quality IELTS, PTE,
                and German language preparation with experienced, certified
                trainers who understand the demands of each exam.
              </p>
            </div>
            <div className="bg-baltic-blue rounded-xl p-8 text-white">
              <h3 className="text-xl font-semibold mb-4">
                Why Choose Aussiz?
              </h3>
              <ul className="space-y-3 text-blue-100">
                <li>Official British Council IELTS Test Centre</li>
                <li>Certified, experienced language trainers</li>
                <li>Both classroom and online learning options</li>
                <li>Modern facilities at Komora Centre, Eldoret</li>
                <li>Proven track record of student success</li>
                <li>Personalised attention in small class sizes</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            <Link href="/about/team" className="block border border-gray-200 rounded-xl p-6 bg-white hover:shadow-lg transition-shadow text-center">
              <div className="text-3xl mb-3">👥</div>
              <h3 className="font-semibold text-baltic-blue mb-1">Our Team</h3>
              <p className="text-gray-600 text-sm">Meet our leadership and instructors</p>
            </Link>
            <Link href="/about/testimonials" className="block border border-gray-200 rounded-xl p-6 bg-white hover:shadow-lg transition-shadow text-center">
              <div className="text-3xl mb-3">⭐</div>
              <h3 className="font-semibold text-baltic-blue mb-1">Success Stories</h3>
              <p className="text-gray-600 text-sm">Read student testimonials and reviews</p>
            </Link>
            <Link href="/about/partnerships" className="block border border-gray-200 rounded-xl p-6 bg-white hover:shadow-lg transition-shadow text-center">
              <div className="text-3xl mb-3">🤝</div>
              <h3 className="font-semibold text-baltic-blue mb-1">Partnerships</h3>
              <p className="text-gray-600 text-sm">Our accreditations and affiliations</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}