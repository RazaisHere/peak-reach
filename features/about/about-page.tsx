import { AboutCTA } from "@/components/about/about-cta";
import { AboutHero } from "@/components/about/about-hero";
import { AboutProcess } from "@/components/about/about-process";
import { Achievements } from "@/components/about/achievements";
import { CoreValues } from "@/components/about/core-values";
import { MissionVision } from "@/components/about/mission-vision";
import { OurStory } from "@/components/about/our-story";
import { OurTeam } from "@/components/about/our-team";
import { WhyChoose } from "@/components/about/why-choose";
import { Footer } from "@/components/landing/footer";
import { SiteNavbar } from "@/components/layout/site-navbar";

export function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-transparent text-foreground">
      <SiteNavbar />
      <AboutHero />
      <OurStory />
      <MissionVision />
      <CoreValues />
      <WhyChoose />
      <AboutProcess />
      <OurTeam />
      <Achievements />
      <AboutCTA />
      <Footer />
    </div>
  );
}

