import type { Metadata } from "next";

import { BlogPage } from "@/features/blog/blog-page";

export const metadata: Metadata = {
  title: "Blog — Peak Reach Digital",
  description:
    "Expert digital marketing articles, SEO guides, AI trends, PPC strategies, and business growth insights from the Peak Reach Digital team.",
  openGraph: {
    title: "Blog — Peak Reach Digital",
    description:
      "Digital marketing insights and industry news — actionable strategies from Peak Reach Digital.",
    type: "website",
  },
};

export default function Blog() {
  return <BlogPage />;
}
