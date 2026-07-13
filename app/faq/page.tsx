import type { Metadata } from "next";

import { FaqPage } from "@/features/faq/faq-page";

export const metadata: Metadata = {
  title: "FAQ — Peak Reach Digital",
  description:
    "Find answers to common questions about Peak Reach Digital's services, process, pricing, industries, timelines, and how we help businesses grow online.",
  openGraph: {
    title: "FAQ — Peak Reach Digital",
    description:
      "Frequently asked questions about digital marketing services, customized strategies, and getting started with Peak Reach Digital.",
    type: "website",
  },
};

export default function FAQ() {
  return <FaqPage />;
}
