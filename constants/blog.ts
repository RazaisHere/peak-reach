import {
  BarChart3,
  Bot,
  Megaphone,
  Palette,
  Search,
  Share2,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type BlogCategory =
  | "All"
  | "Newest"
  | "Popular"
  | "SEO"
  | "PPC"
  | "AI Marketing"
  | "Social Media"
  | "Content Marketing"
  | "Branding"
  | "Email Marketing"
  | "Web Development"
  | "Analytics";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<BlogCategory, "All" | "Newest" | "Popular">;
  author: string;
  date: string;
  readTime: string;
  popular?: boolean;
  gradient: [string, string];
  glow: string;
}

export interface BlogAuthor {
  name: string;
  role: string;
  bio: string;
  initial: string;
  gradient: string;
  linkedin: string;
}

export interface PopularCategory {
  label: string;
  count: number;
  icon: LucideIcon;
  color: string;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "All",
  "Newest",
  "Popular",
  "SEO",
  "PPC",
  "AI Marketing",
  "Social Media",
  "Content Marketing",
  "Branding",
  "Email Marketing",
  "Web Development",
  "Analytics",
];

export const BLOG_TAGS = [
  "SEO",
  "PPC",
  "AI",
  "Social Media",
  "Content",
  "Branding",
  "Email",
  "CRO",
  "Analytics",
  "Automation",
  "Local SEO",
  "Strategy",
] as const;

export const FEATURED_BLOG_POST: BlogPost = {
  id: "featured",
  slug: "future-of-ai-digital-marketing",
  title: "The Future of AI in Digital Marketing",
  excerpt:
    "Artificial intelligence is reshaping how brands plan campaigns, personalize experiences, and measure ROI. Explore the trends, tools, and strategies defining marketing in 2026 and beyond.",
  category: "AI Marketing",
  author: "Sarah Mitchell",
  date: "Mar 10, 2026",
  readTime: "14 min read",
  popular: true,
  gradient: ["#131B3D", "#1b2a5e"],
  glow: "#B6FFA1",
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "seo-strategies-every-business",
    title: "10 SEO Strategies Every Business Should Know",
    excerpt:
      "Master the fundamentals of search optimization with proven tactics that drive organic traffic and qualified leads.",
    category: "SEO",
    author: "Emily Chen",
    date: "Mar 9, 2026",
    readTime: "10 min read",
    popular: true,
    gradient: ["#131B3D", "#0a3d24"],
    glow: "#B6FFA1",
  },
  {
    id: "2",
    slug: "future-of-ai-digital-marketing",
    title: "The Future of AI in Digital Marketing",
    excerpt:
      "How AI tools are transforming campaign optimization, content creation, and customer targeting across every channel.",
    category: "AI Marketing",
    author: "Sarah Mitchell",
    date: "Mar 8, 2026",
    readTime: "14 min read",
    popular: true,
    gradient: ["#131B3D", "#1b2a5e"],
    glow: "#FEFFA7",
  },
  {
    id: "3",
    slug: "google-ads-mistakes",
    title: "Google Ads Mistakes That Cost You Money",
    excerpt:
      "Avoid the most common PPC pitfalls that drain budgets and learn how to optimize for maximum return on ad spend.",
    category: "PPC",
    author: "James Rodriguez",
    date: "Mar 7, 2026",
    readTime: "8 min read",
    popular: true,
    gradient: ["#131B3D", "#3d1e0a"],
    glow: "#FF5C00",
  },
  {
    id: "4",
    slug: "social-media-trends-2026",
    title: "Social Media Trends for 2026",
    excerpt:
      "Stay ahead of the curve with the platforms, formats, and strategies driving engagement this year.",
    category: "Social Media",
    author: "Lisa Park",
    date: "Mar 6, 2026",
    readTime: "7 min read",
    gradient: ["#131B3D", "#2a1b5e"],
    glow: "#6EE7FF",
  },
  {
    id: "5",
    slug: "increase-website-conversion-rates",
    title: "How to Increase Website Conversion Rates",
    excerpt:
      "Practical CRO techniques to turn more visitors into customers — from landing pages to checkout flows.",
    category: "Analytics",
    author: "David Kim",
    date: "Mar 5, 2026",
    readTime: "11 min read",
    popular: true,
    gradient: ["#131B3D", "#0a2d3d"],
    glow: "#B6FFA1",
  },
  {
    id: "6",
    slug: "why-every-business-needs-local-seo",
    title: "Why Every Business Needs Local SEO",
    excerpt:
      "Dominate local search results and attract nearby customers with a targeted local SEO strategy.",
    category: "SEO",
    author: "Emily Chen",
    date: "Mar 4, 2026",
    readTime: "9 min read",
    gradient: ["#131B3D", "#1a3d2a"],
    glow: "#FEFFA7",
  },
  {
    id: "7",
    slug: "email-marketing-best-practices",
    title: "Email Marketing Best Practices",
    excerpt:
      "Build lists, craft compelling campaigns, and automate sequences that nurture leads into loyal customers.",
    category: "Email Marketing",
    author: "Sarah Mitchell",
    date: "Mar 3, 2026",
    readTime: "8 min read",
    gradient: ["#131B3D", "#3d2a0a"],
    glow: "#FF5C00",
  },
  {
    id: "8",
    slug: "building-strong-brand-online",
    title: "Building a Strong Brand Online",
    excerpt:
      "Create a cohesive digital identity that builds trust, recognition, and lasting customer relationships.",
    category: "Branding",
    author: "Lisa Park",
    date: "Mar 2, 2026",
    readTime: "10 min read",
    gradient: ["#131B3D", "#2d1a5e"],
    glow: "#B6FFA1",
  },
  {
    id: "9",
    slug: "marketing-automation-saves-time",
    title: "Marketing Automation That Saves Time",
    excerpt:
      "Streamline workflows, personalize at scale, and free your team to focus on strategy and creativity.",
    category: "Content Marketing",
    author: "James Rodriguez",
    date: "Mar 1, 2026",
    readTime: "7 min read",
    gradient: ["#131B3D", "#0a2840"],
    glow: "#6EE7FF",
  },
];

export const POPULAR_CATEGORIES: PopularCategory[] = [
  { label: "SEO", count: 24, icon: Search, color: "#B6FFA1" },
  { label: "PPC", count: 18, icon: Target, color: "#FF5C00" },
  { label: "Social Media", count: 21, icon: Share2, color: "#6EE7FF" },
  { label: "AI Marketing", count: 15, icon: Bot, color: "#FEFFA7" },
  { label: "Content Marketing", count: 19, icon: Megaphone, color: "#B6FFA1" },
  { label: "Brand Strategy", count: 12, icon: Palette, color: "#FEFFA7" },
  { label: "Analytics", count: 14, icon: BarChart3, color: "#FF5C00" },
  { label: "Web Development", count: 11, icon: Wrench, color: "#6EE7FF" },
];

export const BLOG_AUTHORS: BlogAuthor[] = [
  {
    name: "Sarah Mitchell",
    role: "Head of Content Strategy",
    bio: "10+ years crafting data-driven content strategies for B2B and DTC brands.",
    initial: "SM",
    gradient: "linear-gradient(135deg, #B6FFA1, #FEFFA7)",
    linkedin: "#",
  },
  {
    name: "Emily Chen",
    role: "SEO & Content Lead",
    bio: "Technical SEO expert passionate about organic growth and search visibility.",
    initial: "EC",
    gradient: "linear-gradient(135deg, #6EE7FF, #B6FFA1)",
    linkedin: "#",
  },
  {
    name: "James Rodriguez",
    role: "Paid Media Specialist",
    bio: "PPC strategist who has managed $10M+ in ad spend across Google and Meta.",
    initial: "JR",
    gradient: "linear-gradient(135deg, #FEFFA7, #FF5C00)",
    linkedin: "#",
  },
  {
    name: "Lisa Park",
    role: "Social & Brand Director",
    bio: "Building memorable brand experiences across social channels and digital touchpoints.",
    initial: "LP",
    gradient: "linear-gradient(135deg, #FF5C00, #FEFFA7)",
    linkedin: "#",
  },
];

export const MOST_READ_POSTS = BLOG_POSTS.filter((p) => p.popular).slice(0, 5);
export const RECENT_POSTS = [...BLOG_POSTS].slice(0, 5);
