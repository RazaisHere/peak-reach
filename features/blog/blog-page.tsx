import { BlogAuthors } from "@/components/blog/blog-authors";
import { BlogCTA } from "@/components/blog/blog-cta";
import { BlogFeatured } from "@/components/blog/blog-featured";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogMainContent } from "@/components/blog/blog-main-content";
import { BlogNewsletter } from "@/components/blog/blog-newsletter";
import { PopularCategories } from "@/components/blog/popular-categories";
import { ReadingProgress } from "@/components/insights/reading-progress";
import { Footer } from "@/components/landing/footer";
import { SiteNavbar } from "@/components/layout/site-navbar";

export function BlogPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-transparent text-foreground">
      <ReadingProgress />
      <SiteNavbar />
      <BlogHero />
      <BlogFeatured />
      <BlogMainContent />
      <PopularCategories />
      <BlogNewsletter />
      <BlogAuthors />
      <BlogCTA />
      <Footer />
    </div>
  );
}

