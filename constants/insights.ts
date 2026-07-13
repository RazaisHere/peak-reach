import {
  BarChart3,
  BookOpen,
  Bot,
  Calculator,
  Calendar,
  ClipboardList,
  FileText,
  LineChart,
  Mail,
  Megaphone,
  Palette,
  Search,
  Share2,
  Target,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type InsightCategory =
  | "All"
  | "Newest"
  | "Most Popular"
  | "SEO"
  | "PPC"
  | "AI Marketing"
  | "Social Media"
  | "Content Marketing"
  | "Branding"
  | "Web Development"
  | "Email Marketing";

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<InsightCategory, "All" | "Newest" | "Most Popular">;
  author: string;
  date: string;
  readTime: string;
  popular?: boolean;
  gradient: [string, string];
  glow: string;
}

export interface InsightResource {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
}

export interface TrendingTopic {
  icon: LucideIcon;
  label: string;
  color: string;
}

export interface WhyReadItem {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
}

export interface CaseStoryPreview {
  industry: string;
  challenge: string;
  solution: string;
  metric: string;
  metricLabel: string;
  n: number;
  suffix: string;
  gradient: [string, string];
  glow: string;
}

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  "All",
  "Newest",
  "Most Popular",
  "SEO",
  "PPC",
  "AI Marketing",
  "Social Media",
  "Content Marketing",
  "Branding",
  "Web Development",
  "Email Marketing",
];

export const FEATURED_ARTICLE: InsightArticle = {
  id: "featured",
  slug: "ai-transforming-digital-marketing-2026",
  title: "How AI Is Transforming Digital Marketing in 2026",
  excerpt:
    "From predictive analytics to generative creative, AI is reshaping how growth teams plan, execute, and optimize campaigns. Here's what leading brands are doing differently.",
  category: "AI Marketing",
  author: "Sarah Mitchell",
  date: "Mar 8, 2026",
  readTime: "12 min read",
  popular: true,
  gradient: ["#131B3D", "#1b2a5e"],
  glow: "#B6FFA1",
};

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: "1",
    slug: "seo-strategies-2026",
    title: "10 SEO Strategies That Still Work in 2026",
    excerpt:
      "Cut through the noise with proven tactics for rankings, traffic, and qualified organic leads.",
    category: "SEO",
    author: "Emily Chen",
    date: "Mar 5, 2026",
    readTime: "9 min read",
    popular: true,
    gradient: ["#131B3D", "#0a3d24"],
    glow: "#B6FFA1",
  },
  {
    id: "2",
    slug: "google-ads-optimization",
    title: "Google Ads Optimization Guide for Maximum ROAS",
    excerpt:
      "Structure, bidding, and creative frameworks that turn ad spend into predictable revenue.",
    category: "PPC",
    author: "Marcus Thompson",
    date: "Feb 28, 2026",
    readTime: "11 min read",
    popular: true,
    gradient: ["#131B3D", "#3d1e0a"],
    glow: "#FF5C00",
  },
  {
    id: "3",
    slug: "social-media-trends",
    title: "Social Media Trends Every Business Should Know",
    excerpt:
      "Platform shifts, content formats, and engagement patterns defining social growth this year.",
    category: "Social Media",
    author: "James Rivera",
    date: "Feb 22, 2026",
    readTime: "7 min read",
    gradient: ["#131B3D", "#2a1b5e"],
    glow: "#FEFFA7",
  },
  {
    id: "4",
    slug: "website-optimization-conversions",
    title: "Website Optimization for Higher Conversions",
    excerpt:
      "UX, speed, and CRO principles that turn more visitors into customers without more traffic.",
    category: "Web Development",
    author: "Sarah Mitchell",
    date: "Feb 15, 2026",
    readTime: "8 min read",
    gradient: ["#131B3D", "#0a2a3d"],
    glow: "#6EE7FF",
  },
  {
    id: "5",
    slug: "content-marketing-leads",
    title: "Content Marketing That Generates Leads",
    excerpt: "Editorial systems and distribution playbooks built for pipeline, not pageviews.",
    category: "Content Marketing",
    author: "Emily Chen",
    date: "Feb 10, 2026",
    readTime: "10 min read",
    popular: true,
    gradient: ["#131B3D", "#3d2a0a"],
    glow: "#FEFFA7",
  },
  {
    id: "6",
    slug: "email-marketing-best-practices",
    title: "Email Marketing Best Practices for 2026",
    excerpt: "Lifecycle automation, segmentation, and copy that drives opens, clicks, and revenue.",
    category: "Email Marketing",
    author: "James Rivera",
    date: "Feb 3, 2026",
    readTime: "6 min read",
    gradient: ["#131B3D", "#1b3d2a"],
    glow: "#B6FFA1",
  },
  {
    id: "7",
    slug: "local-seo-small-business",
    title: "Local SEO Tips for Small Businesses",
    excerpt: "Maps, reviews, and local content strategies that win nearby customers.",
    category: "SEO",
    author: "Marcus Thompson",
    date: "Jan 27, 2026",
    readTime: "7 min read",
    gradient: ["#131B3D", "#0a3d24"],
    glow: "#B6FFA1",
  },
  {
    id: "8",
    slug: "brand-strategy-dtc",
    title: "Brand Strategy for DTC Growth in Crowded Markets",
    excerpt:
      "Positioning, narrative, and visual identity that earns attention without bigger budgets.",
    category: "Branding",
    author: "Sarah Mitchell",
    date: "Jan 20, 2026",
    readTime: "9 min read",
    gradient: ["#131B3D", "#3d1e3d"],
    glow: "#FF5C00",
  },
];

export const TRENDING_TOPICS: TrendingTopic[] = [
  { icon: Search, label: "SEO", color: "#B6FFA1" },
  { icon: Bot, label: "AI Marketing", color: "#FEFFA7" },
  { icon: BarChart3, label: "Analytics", color: "#6EE7FF" },
  { icon: Target, label: "Google Ads", color: "#FF5C00" },
  { icon: TrendingUp, label: "Lead Generation", color: "#B6FFA1" },
  { icon: Palette, label: "Brand Strategy", color: "#FEFFA7" },
  { icon: LineChart, label: "Conversion Rate Optimization", color: "#FF5C00" },
  { icon: Share2, label: "Social Media", color: "#6EE7FF" },
  { icon: Zap, label: "Marketing Automation", color: "#B6FFA1" },
  { icon: FileText, label: "Content Strategy", color: "#FEFFA7" },
];

export const INSIGHT_RESOURCES: InsightResource[] = [
  {
    icon: ClipboardList,
    title: "Free SEO Checklist",
    desc: "50-point technical and on-page audit checklist for immediate wins.",
    color: "#B6FFA1",
  },
  {
    icon: BookOpen,
    title: "Digital Marketing Playbook",
    desc: "Quarterly planning framework used by our senior growth strategists.",
    color: "#FEFFA7",
  },
  {
    icon: Search,
    title: "Website Audit Guide",
    desc: "Step-by-step guide to diagnose conversion leaks and UX friction.",
    color: "#FF5C00",
  },
  {
    icon: Calendar,
    title: "Content Calendar Template",
    desc: "Editorial calendar template for consistent, SEO-native publishing.",
    color: "#6EE7FF",
  },
  {
    icon: Calculator,
    title: "Marketing ROI Calculator",
    desc: "Model channel spend, CAC, and projected returns before you scale.",
    color: "#B6FFA1",
  },
  {
    icon: TrendingUp,
    title: "Growth Strategy Guide",
    desc: "ICP, channel mix, and KPI framework for compounding pipeline.",
    color: "#FEFFA7",
  },
];

export const WHY_READ_INSIGHTS: WhyReadItem[] = [
  {
    icon: BookOpen,
    title: "Expert Industry Knowledge",
    desc: "Insights from senior strategists who ship weekly across every major channel.",
    color: "#B6FFA1",
  },
  {
    icon: Target,
    title: "Actionable Growth Strategies",
    desc: "No fluff — every article includes tactics you can implement this quarter.",
    color: "#FEFFA7",
  },
  {
    icon: TrendingUp,
    title: "Latest Marketing Trends",
    desc: "Stay ahead of platform shifts, AI tools, and algorithm updates.",
    color: "#FF5C00",
  },
  {
    icon: BarChart3,
    title: "Real Business Case Studies",
    desc: "Learn from campaigns and funnels that drove measurable revenue.",
    color: "#6EE7FF",
  },
];

export const CASE_STORY_PREVIEWS: CaseStoryPreview[] = [
  {
    industry: "SaaS · B2B",
    challenge: "Stagnant organic traffic despite heavy content investment.",
    solution: "Technical SEO overhaul + topic cluster strategy across 40 pillars.",
    metric: "+180%",
    metricLabel: "Organic Traffic",
    n: 180,
    suffix: "%",
    gradient: ["#131B3D", "#0a3d24"],
    glow: "#B6FFA1",
  },
  {
    industry: "DTC · E-Commerce",
    challenge: "Rising CAC on Meta with flat conversion rates.",
    solution: "Creative testing system + landing page CRO across paid funnel.",
    metric: "+240%",
    metricLabel: "Lead Growth",
    n: 240,
    suffix: "%",
    gradient: ["#131B3D", "#3d1e0a"],
    glow: "#FF5C00",
  },
  {
    industry: "Fintech",
    challenge: "Low ROAS on Google Ads with poor attribution clarity.",
    solution: "Restructured campaigns, offline conversion import, and bid automation.",
    metric: "4.8×",
    metricLabel: "ROAS",
    n: 4.8,
    suffix: "×",
    gradient: ["#131B3D", "#1b2a5e"],
    glow: "#FEFFA7",
  },
];
