import type { Metadata } from "next";

import { PricingPage } from "@/features/pricing/pricing-page";

export const metadata: Metadata = {
  title: "Pricing — Peak Reach Digital",
  description:
    "Simple, transparent pricing for digital marketing and web solutions. Choose Startup, Scaleup, or Enterprise plans designed to help your business grow online.",
  openGraph: {
    title: "Pricing — Peak Reach Digital",
    description:
      "Premium digital marketing plans starting at $59.99/month. No hidden fees, dedicated experts, ROI-focused strategies.",
    type: "website",
  },
};

export default function Pricing() {
  return <PricingPage />;
}
