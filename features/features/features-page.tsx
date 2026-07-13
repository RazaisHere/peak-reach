import { ClientSuccess } from "@/components/features/client-success";
import { FeaturesCTA } from "@/components/features/features-cta";
import { FeaturesGrid } from "@/components/features/features-grid";
import { FeaturesHero } from "@/components/features/features-hero";
import { FeaturesWhyChoose } from "@/components/features/features-why-choose";
import { HowWeWork } from "@/components/features/how-we-work";
import { PerformanceMetrics } from "@/components/features/performance-metrics";
import { TechStack } from "@/components/features/tech-stack";
import { Footer } from "@/components/landing/footer";
import { SiteNavbar } from "@/components/layout/site-navbar";

export function FeaturesPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-transparent text-foreground">
      <SiteNavbar />
      <FeaturesHero />
      <FeaturesGrid />
      <TechStack />
      <HowWeWork />
      <FeaturesWhyChoose />
      <PerformanceMetrics />
      <ClientSuccess />
      <FeaturesCTA />
      <Footer />
    </div>
  );
}

