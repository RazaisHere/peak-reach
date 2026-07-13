import type { Metadata } from "next";

import { FeaturesPage } from "@/features/features/features-page";

export const metadata: Metadata = {
  title: "Features — Peak Reach Digital",
  description:
    "Discover why businesses choose Peak Reach Digital: AI-powered optimization, data-driven marketing, real-time reporting, multi-channel campaigns, and proven growth strategies.",
  openGraph: {
    title: "Features — Peak Reach Digital",
    description:
      "Powerful features designed to accelerate your growth — technology, strategy, and expertise in one premium agency.",
    type: "website",
  },
};

export default function Features() {
  return <FeaturesPage />;
}
