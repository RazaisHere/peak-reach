import { ConnectSocial } from "@/components/contact/connect-social";
import { ContactCTA } from "@/components/contact/contact-cta";
import { ContactFaq } from "@/components/contact/contact-faq";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactInfo } from "@/components/contact/contact-info";
import { ContactNewsletter } from "@/components/contact/contact-newsletter";
import { OfficeSection } from "@/components/contact/office-section";
import { WhyContact } from "@/components/contact/why-contact";
import { Footer } from "@/components/landing/footer";
import { SiteNavbar } from "@/components/layout/site-navbar";

export function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-transparent text-foreground">
      <SiteNavbar />
      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <WhyContact />
      <ContactFaq />
      <OfficeSection />
      <ConnectSocial />
      <ContactNewsletter />
      <ContactCTA />
      <Footer />
    </div>
  );
}

