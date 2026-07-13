import { ArticlesSection } from "@/components/insights/articles-section";
import { CaseStoriesPreview } from "@/components/insights/case-stories-preview";
import { FeaturedArticle } from "@/components/insights/featured-article";
import { InsightsCTA } from "@/components/insights/insights-cta";
import { InsightsHero } from "@/components/insights/insights-hero";
import { InsightsNewsletter } from "@/components/insights/insights-newsletter";
import { ReadingProgress } from "@/components/insights/reading-progress";
import { ResourcesSection } from "@/components/insights/resources-section";
import { TrendingTopics } from "@/components/insights/trending-topics";
import { WhyReadInsights } from "@/components/insights/why-read-insights";
import { Footer } from "@/components/landing/footer";
import { SiteNavbar } from "@/components/layout/site-navbar";

export function InsightsPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-transparent text-foreground">
      <ReadingProgress />
      <SiteNavbar />
      <InsightsHero />
      <FeaturedArticle />
      <ArticlesSection />
      <TrendingTopics />
      <InsightsNewsletter />
      <ResourcesSection />
      <WhyReadInsights />
      <CaseStoriesPreview />
      <InsightsCTA />
      <Footer />
    </div>
  );
}

