import { PricingCards } from "@/components/pricing/pricing-cards";
import { PricingComparison } from "@/components/pricing/pricing-comparison";
import { PricingCTA } from "@/components/pricing/pricing-cta";
import { PricingFaq } from "@/components/pricing/pricing-faq";
import { PricingHero } from "@/components/pricing/pricing-hero";
import { PricingProcess } from "@/components/pricing/pricing-process";
import { PricingTestimonials } from "@/components/pricing/pricing-testimonials";
import { PricingWhyChoose } from "@/components/pricing/pricing-why-choose";
import { Footer } from "@/components/landing/footer";
import { SiteNavbar } from "@/components/layout/site-navbar";

export function PricingPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-transparent text-foreground">
      <SiteNavbar />
      <PricingHero />
      <PricingCards />
      <PricingComparison />
      <PricingWhyChoose />
      <PricingProcess />
      <PricingFaq />
      <PricingTestimonials />
      <PricingCTA />
      <Footer />
    </div>
  );
}

