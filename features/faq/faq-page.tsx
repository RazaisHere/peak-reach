import { FaqContent } from "@/components/faq/faq-content";
import { FaqCTA } from "@/components/faq/faq-cta";
import { FaqHero } from "@/components/faq/faq-hero";
import { FaqWhyChoose } from "@/components/faq/faq-why-choose";
import { Footer } from "@/components/landing/footer";
import { SiteNavbar } from "@/components/layout/site-navbar";

export function FaqPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-transparent text-foreground">
      <SiteNavbar />
      <FaqHero />
      <FaqContent />
      <FaqWhyChoose />
      <FaqCTA />
      <Footer />
    </div>
  );
}

