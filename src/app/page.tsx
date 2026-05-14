import { PageTransition } from "@/components/layout/page-transition";
import { AboutSection } from "@/components/sections/about-section";
import { AchievementsSection } from "@/components/sections/achievements-section";
import { ContactSection } from "@/components/sections/contact-section";
import { GithubSection } from "@/components/sections/github-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SignatureClosingSection } from "@/components/sections/signature-closing-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { CompetitionsLeadershipSection } from "@/components/sections/competitions-leadership-section";
import { VisionSection } from "@/components/sections/vision-section";
import { AcademyWorldMap } from "@/components/sections/academy-world-map";

export default function Home() {
  return (
    <PageTransition>
      <main id="main" className="relative">
        <HeroSection />
        <AboutSection />
        <AcademyWorldMap />
        <VisionSection />
        <CompetitionsLeadershipSection />
        <AchievementsSection />
        <SkillsSection />
        <ProjectsSection />
        <GithubSection />
        <SignatureClosingSection />
        <ContactSection />
      </main>
    </PageTransition>
  );
}
