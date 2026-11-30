import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import CoursesGrid from "./components/CoursesGrid";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";

export default function Home() {
  return (
    <div>
      <Hero
        title="IELTS TRAINING & OFFICIAL TEST CENTRE"
        subtitle="Prepare for your IELTS exam with focused training at an official British Council IELTS examination centre in Eldoret."
        ctaPrimary={{ label: "Book IELTS Test", href: "/programs/ielts-booking" }}
        ctaSecondary={{ label: "Explore Courses", href: "/programs" }}
      />
      <StatsSection />
      <CoursesGrid />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
