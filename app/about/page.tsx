import type { Metadata } from "next";

import { AboutPage } from "@/features/about/about-page";

export const metadata: Metadata = {
  title: "About Us — Peak Reach Digital",
  description:
    "Learn about Peak Reach Digital — a results-driven digital marketing agency helping businesses grow through transparent, data-driven strategies.",
  openGraph: {
    title: "About Us — Peak Reach Digital",
    description:
      "Discover our story, mission, values, and the team behind Peak Reach Digital's compounding growth strategies.",
    type: "website",
  },
};

export default function About() {
  return <AboutPage />;
}
