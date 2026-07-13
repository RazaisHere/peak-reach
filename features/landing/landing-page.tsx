import { CaseStudies } from "@/components/landing/case-studies";
import { FinalCTA } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { LogoMarquee } from "@/components/landing/logo-marquee";
import { Navbar } from "@/components/landing/navbar";
import { Process } from "@/components/landing/process";
import { Services } from "@/components/landing/services";
import { Stats } from "@/components/landing/stats";
import { Testimonials } from "@/components/landing/testimonials";
import { WhyUs } from "@/components/landing/why-us";

export function LandingPage() {
  return (
    <div id="home" className="relative min-h-screen overflow-x-clip bg-transparent text-foreground">
      <Navbar />
      <Hero />
      <LogoMarquee />
      <WhyUs />
      <Services />
      <Stats />
      <CaseStudies />
      <Testimonials />
      <Process />
      <FinalCTA />
      <Footer />
    </div>
  );
}

