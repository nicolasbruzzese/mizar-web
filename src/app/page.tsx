import { AudienceSection } from "@/components/marketing/AudienceSection";
import { DailyActionsSection } from "@/components/marketing/DailyActionsSection";
import { FinalCTA } from "@/components/marketing/FinalCTA";
import { HeroSection } from "@/components/marketing/HeroSection";
import { HowItWorksSection } from "@/components/marketing/HowItWorksSection";
import { LandingFooter } from "@/components/marketing/LandingFooter";
import { LandingHeader } from "@/components/marketing/LandingHeader";
import { MentorPreview } from "@/components/marketing/MentorPreview";
import { ProblemSection } from "@/components/marketing/ProblemSection";
import { RoadmapPreview } from "@/components/marketing/RoadmapPreview";

export default function Home() {
  return (
    <>
      <LandingHeader />
      <main id="contenido-principal" tabIndex={-1}>
        <HeroSection />
        <ProblemSection />
        <HowItWorksSection />
        <DailyActionsSection />
        <RoadmapPreview />
        <MentorPreview />
        <AudienceSection />
        <FinalCTA />
      </main>
      <LandingFooter />
    </>
  );
}
