import { ServicesCTA } from "@/components/services/services-cta";
import { ServicesFaq } from "@/components/services/services-faq";
import { ServicesGrid } from "@/components/services/services-grid";
import { ServicesHero } from "@/components/services/services-hero";
import { ServicesIndustries } from "@/components/services/services-industries";
import { ServicesOverview } from "@/components/services/services-overview";
import { ServicesProcess } from "@/components/services/services-process";
import { ServicesResults } from "@/components/services/services-results";
import { ServicesTestimonials } from "@/components/services/services-testimonials";
import { ServicesWhyChoose } from "@/components/services/services-why-choose";
import { Footer } from "@/components/landing/footer";
import { SiteNavbar } from "@/components/layout/site-navbar";

export function ServicesPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-transparent text-foreground">
      <SiteNavbar />
      <ServicesHero />
      <ServicesOverview />
      <ServicesGrid />
      <ServicesProcess />
      <ServicesWhyChoose />
      <ServicesIndustries />
      <ServicesResults />
      <ServicesTestimonials />
      <ServicesFaq />
      <ServicesCTA />
      <Footer />
    </div>
  );
}

