import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { RostrumStory } from "@/components/sections/rostrum-story";
import { Stats } from "@/components/sections/stats";
import { Pillars } from "@/components/sections/pillars";
import { Journey } from "@/components/sections/journey";
import { SpecialistPod } from "@/components/sections/specialist-pod";
import { Experts } from "@/components/sections/experts";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { ProfileDevelopment } from "@/components/sections/profile-development";
import { Tutoring } from "@/components/sections/tutoring";
import { EssayStrategy } from "@/components/sections/essay-strategy";
import { AcceptanceStories } from "@/components/sections/acceptance-stories";
import { CtaBanner } from "@/components/sections/cta-banner";
import { StudentJourneys } from "@/components/sections/student-journeys";
import { Locations } from "@/components/sections/locations";
import { JourneyNumbers } from "@/components/sections/journey-numbers";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fffdf6] font-sans text-[#152f7a] antialiased">
      <Navbar />
      <main className="flex flex-grow flex-col gap-[80px] pt-[90px] xl:pt-[113px]">
        <Hero />
        <RostrumStory />
        <JourneyNumbers />
        <Pillars />
        <Journey />
        <SpecialistPod />
        <Experts />
        <LogoMarquee />
        <ProfileDevelopment />
        <Tutoring />
        <EssayStrategy />
        <AcceptanceStories />
        <CtaBanner />
        <StudentJourneys />
        <Locations />
      </main>
      <Footer />
    </div>
  );
}
