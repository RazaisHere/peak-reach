import type { Metadata } from "next";

import { InsightsPage } from "@/features/insights/insights-page";

export const metadata: Metadata = {
  title: "Insights — Peak Reach Digital",
  description:
    "Expert digital marketing insights, SEO strategies, AI trends, and growth playbooks from Peak Reach Digital. Stay ahead with actionable articles and free resources.",
  openGraph: {
    title: "Insights — Peak Reach Digital",
    description:
      "Marketing knowledge hub featuring SEO, PPC, AI, content strategy, and industry trends.",
    type: "website",
  },
};

export default function Insights() {
  return <InsightsPage />;
}
