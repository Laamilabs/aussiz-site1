import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import CoursesGrid from "./components/CoursesGrid";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";
import HomeNewsSpotlight from "./components/HomeNewsSpotlight";
import LocationsSection from "./components/LocationsSection";
import { createPageMetadata } from "./seo";

export const metadata = createPageMetadata({
  title: "IELTS testing and training in Eldoret and Kitale",
  description: "Prepare for IELTS and book your exam at an official British Council test centre in Eldoret. Visit Aussiz Education in Eldoret or Kitale for language and computer courses.",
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
      <LocationsSection />
      <CoursesGrid />
      <HomeNewsSpotlight />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
