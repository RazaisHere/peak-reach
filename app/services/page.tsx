import type { Metadata } from "next";

import { ServicesPage } from "@/features/services/services-page";

export const metadata: Metadata = {
  title: "Services — Peak Reach Digital",
  description:
    "Full-stack digital marketing services including SEO, PPC, social media, content, email, web development, branding, and analytics. Data-driven strategies that drive real business growth.",
  openGraph: {
    title: "Services — Peak Reach Digital",
    description:
      "SEO, paid advertising, social media, content marketing, and more — customized strategies for measurable growth.",
    type: "website",
  },
};

export default function Services() {
  return <ServicesPage />;
}
