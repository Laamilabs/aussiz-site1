import Hero from "../../components/Hero";

export const metadata = {
  title: "Accreditations & Partnerships — Aussiz Education",
  description: "Learn about our official British Council partnership, accreditation markers, and institutional affiliations at Aussiz Education.",
};

export default function PartnershipsPage() {
  return (
    <div>
      <Hero
        title="Accreditations &amp; Partnerships"
        subtitle="Official affiliations and recognition that underscore our commitment to quality language training and testing."
      />

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-baltic-blue mb-10 text-center">
            Our Partnerships
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">🏅</span>
                <div>
                  <h3 className="text-lg font-semibold text-baltic-blue">
                    British Council IELTS Partner
                  </h3>
                  <p className="text-sm text-gray-600">Official Test Centre</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                Aussiz Education is an officially registered British Council IELTS
                Test Centre in Eldoret. This means students can take the IELTS exam
                in a familiar, comfortable environment with full British Council
                standards and support.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">🎯</span>
                <div>
                  <h3 className="text-lg font-semibold text-baltic-blue">
                    Goethe-Institut Curriculum Partner
                  </h3>
                  <p className="text-sm text-gray-600">German Language Certification</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                Our German language courses follow the Goethe-Institut CEFR
                framework and prepare students for official certifications from
                A1 through B2, recognised globally for study, work, and immigration.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">📚</span>
                <div>
                  <h3 className="text-lg font-semibold text-baltic-blue">
                    Pearson PTE Academic Alliance
                  </h3>
                  <p className="text-sm text-gray-600">PTE Preparation Partner</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                As a PTE preparation provider, we use official Pearson materials
                and practice platforms to ensure students are fully prepared for
                the computer-based PTE Academic exam.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">🏛️</span>
                <div>
                  <h3 className="text-lg font-semibold text-baltic-blue">
                    Kenya Ministry of Education
                  </h3>
                  <p className="text-sm text-gray-600">Registered Training Provider</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                Aussiz Education is registered with the relevant Kenyan authorities
                as an approved training provider, ensuring our programmes meet
                national education standards.
              </p>
            </div>
          </div>

          <div className="mt-12 bg-baltic-blue rounded-xl p-8 text-center text-white max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-2">
              Want to Become a Partner?
            </h3>
            <p className="text-blue-100 mb-6">
              If you are an educational institution or organisation interested in
              partnering with Aussiz, we would love to hear from you.
            </p>
            <a href="/contact" className="inline-block bg-harvest-orange hover:bg-ochre text-white font-semibold px-6 py-3 rounded-full transition-colors">
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}