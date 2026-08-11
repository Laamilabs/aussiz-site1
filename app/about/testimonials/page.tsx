import Hero from "../../components/Hero";
import TestimonialCard from "../../components/TestimonialCard";

export const metadata = {
  title: "Testimonials & Success Stories — Aussiz Education",
  description: "Read testimonials from students who achieved their target IELTS bands, PTE scores, and German certifications at Aussiz Education.",
};

export default function TestimonialsPage() {
  const testimonials = [
    { name: "Grace W.", role: "IELTS Academic — Band 7.5", score: "Target Achieved", text: "Aussiz transformed my speaking confidence. The structured practice and mock tests prepared me perfectly for the real exam." },
    { name: "Brian O.", role: "PTE Academic — 79", score: "Pass", text: "The PTE mock tests were remarkably close to the actual exam. I scored above my target on the first attempt." },
    { name: "Sarah K.", role: "German B1 Certification", score: "Certified", text: "From zero to B1 in 8 months. The A1 to B2 progression was well-structured and the tutors are incredibly supportive." },
    { name: "Michael T.", role: "IELTS General Training — Band 7.0", score: "Target Achieved", text: "I needed a 7.0 for my Skilled Migration visa. The IELTS General prep at Aussiz got me there in two sittings." },
    { name: "Faith N.", role: "German A2 Certification", score: "Certified", text: "Elena made the German classes so engaging. The level-by-level approach meant I never felt overwhelmed." },
    { name: "Samuel R.", role: "PTE Academic — 65", score: "Pass", text: "The Speaking and Writing modules were my weakest areas. The targeted practice sessions made a real difference." },
  ];

  return (
    <div>
      <Hero
        title="Student Success Stories"
        subtitle="Real results from real students who achieved their language goals with us."
      />

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard
                key={t.name}
                name={t.name}
                role={t.role}
                score={t.score}
                text={t.text}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}