import { Code2, Mails, Megaphone, PenTool, Search, Target } from "lucide-react";

import type { ServiceItem } from "@/types/landing";

export const SERVICES: ServiceItem[] = [
  {
    icon: Search,
    title: "SEO",
    desc: "Search-native content and technical SEO that compounds over quarters.",
  },
  {
    icon: Target,
    title: "Google Ads",
    desc: "Precision paid search with attribution you can trust to the last click.",
  },
  {
    icon: Megaphone,
    title: "Social Media",
    desc: "Full-funnel social across Meta, TikTok, and LinkedIn — creative that scales.",
  },
  {
    icon: PenTool,
    title: "Content Marketing",
    desc: "Editorial systems and narrative that build category authority.",
  },
  {
    icon: Mails,
    title: "Email Marketing",
    desc: "Lifecycle automation that turns first-touch into lifetime revenue.",
  },
  {
    icon: Code2,
    title: "Web Development",
    desc: "Conversion-first sites and landing systems engineered for velocity.",
  },
];
