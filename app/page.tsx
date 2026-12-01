import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import CoursesGrid from "./components/CoursesGrid";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";
import HomeNewsSpotlight from "./components/HomeNewsSpotlight";
import { createPageMetadata } from "./seo";

export const metadata = createPageMetadata({
  title: "IELTS test centre and language training in Eldoret",
  description: "Prepare for IELTS and book your exam at an official British Council test centre in Eldoret. Explore IELTS, PTE, German, English and computer courses at Aussiz.",
  path: "/",
});

export default function Home() {
  return (
    <div>
      <Hero
        title="IELTS training and official test centre"
        subtitle="Prepare for your IELTS exam with focused training at an official British Council IELTS examination centre in Eldoret."
        ctaPrimary={{ label: "Book an IELTS test", href: "/programs/ielts-booking" }}
        ctaSecondary={{ label: "Explore courses", href: "/programs" }}
      />
      <StatsSection />
      <CoursesGrid />
      <HomeNewsSpotlight />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
