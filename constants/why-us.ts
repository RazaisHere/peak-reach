import { BarChart3, Brain, Target, type LucideIcon } from "lucide-react";

export interface WhyUsItem {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
}

export const WHY_US_ITEMS: WhyUsItem[] = [
  {
    icon: BarChart3,
    title: "Data Driven",
    desc: "Every decision anchored in analytics, attribution, and cohort truth — never gut-feel.",
    color: "#B6FFA1",
  },
  {
    icon: Brain,
    title: "Creative Strategy",
    desc: "Category-defining creative that earns attention and out-thinks bigger budgets.",
    color: "#FEFFA7",
  },
  {
    icon: Target,
    title: "Results Focused",
    desc: "Pipeline, revenue, and retention — the numbers your CFO actually cares about.",
    color: "#FF5C00",
  },
];
