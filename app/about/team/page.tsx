import Hero from "../../components/Hero";

export const metadata = {
  title: "Our Team — Aussiz Education",
  description: "Meet the leadership and certified language trainers at Aussiz Education & Training Ltd in Eldoret, Kenya.",
};

export default function TeamPage() {
  return (
    <div>
      <Hero
        title="Our Team"
        subtitle="Experienced, certified trainers dedicated to your success in international language exams."
      />

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-baltic-blue mb-10 text-center">
            Leadership &amp; Facilitators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "David Kipchirchir", role: "Director & Founder", bio: "Over 15 years in education with a background in English linguistics and international testing." },
              { name: "Dr. Amina Hassan", role: "Senior IELTS Trainer", bio: "Certified IELTS trainer with a PhD in Applied Linguistics. Specialises in Academic Writing and Speaking." },
              { name: "James Mwangi", role: "PTE Specialist", bio: "PTE Academic expert with extensive experience in computer-based test preparation and scoring analytics." },
              { name: "Elena Müller", role: "German Language Lead", bio: "Certified Goethe-Institut instructor with 10 years teaching experience across all CEFR levels." },
              { name: "Grace Njoroge", role: "IELTS General Trainer", bio: "Specialises in General Training modules with a focus on workplace and migration readiness." },
              { name: "Peter Kibet", role: "Operations Manager", bio: "Manages test centre operations, bookings, and student coordination at the Eldoret venue." },
            ].map((member) => (
              <div key={member.name} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-center">
                <div className="w-20 h-20 bg-baltic-blue rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {member.name.split(" ").map((w) => w[0]).join("")}
                </div>
                <h3 className="text-lg font-semibold text-baltic-blue">
                  {member.name}
                </h3>
                <p className="text-harvest-orange text-sm font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}