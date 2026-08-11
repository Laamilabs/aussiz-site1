import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import CoursesGrid from "./components/CoursesGrid";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";

export default function Home() {
  return (
    <div>
      <Hero
        title="INTERNATIONAL LANGUAGE TRAINING &amp; TEST CENTER"
        subtitle="Prepare for IELTS, PTE Academic, or German language exams with certified trainers"
        ctaPrimary={{ label: "Book IELTS Test", href: "/programs/ielts-booking" }}
        ctaSecondary={{ label: "Enroll in Classes", href: "/programs" }}
      />
      <StatsSection />
      <CoursesGrid />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}