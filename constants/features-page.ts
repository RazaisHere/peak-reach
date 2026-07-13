export const FEATURES_GRID = [
  {
    title: "Data-Driven Marketing",
    desc: "Make informed decisions using analytics, customer insights, and performance tracking.",
    icon: "chart",
  },
  {
    title: "AI-Powered Optimization",
    desc: "Leverage AI tools to optimize campaigns, automate workflows, and improve targeting.",
    icon: "bot",
  },
  {
    title: "Real-Time Performance Reports",
    desc: "Monitor campaign performance with transparent dashboards and detailed monthly reports.",
    icon: "report",
  },
  {
    title: "Customized Marketing Strategies",
    desc: "Every business receives a personalized marketing roadmap based on its goals.",
    icon: "target",
  },
  {
    title: "Fast Campaign Execution",
    desc: "Quick project onboarding and efficient campaign launches without sacrificing quality.",
    icon: "zap",
  },
  {
    title: "Mobile-First Approach",
    desc: "Every website and campaign is optimized for all devices.",
    icon: "mobile",
  },
  {
    title: "Advanced SEO Optimization",
    desc: "Technical SEO, keyword research, on-page optimization, and content strategy.",
    icon: "search",
  },
  {
    title: "Multi-Channel Marketing",
    desc: "Reach customers across Google, Meta, LinkedIn, YouTube, Email, and more.",
    icon: "channels",
  },
  {
    title: "Secure & Reliable",
    desc: "Industry best practices for security, performance, and reliability.",
    icon: "shield",
  },
] as const;

export const TECH_STACK = [
  "Google Ads",
  "Meta Ads",
  "Google Analytics",
  "Search Console",
  "Ahrefs",
  "SEMrush",
  "HubSpot",
  "WordPress",
  "Next.js",
  "React",
  "AI Tools",
  "Marketing Automation",
] as const;

export const FEATURES_PROCESS = [
  {
    step: "01",
    title: "Discovery",
    desc: "Understand your business, goals, and competitive landscape.",
  },
  {
    step: "02",
    title: "Research",
    desc: "Deep-dive into audience behavior, market trends, and opportunities.",
  },
  {
    step: "03",
    title: "Strategy",
    desc: "Build a tailored roadmap aligned with your growth objectives.",
  },
  {
    step: "04",
    title: "Execution",
    desc: "Launch campaigns, build assets, and deploy across channels.",
  },
  {
    step: "05",
    title: "Optimization",
    desc: "Continuously refine based on data, testing, and feedback.",
  },
  { step: "06", title: "Reporting", desc: "Transparent dashboards and insights you can act on." },
  { step: "07", title: "Growth", desc: "Scale what works and compound long-term results." },
] as const;

export const FEATURES_WHY_CHOOSE = [
  {
    title: "Transparent Communication",
    desc: "Clear updates, honest reporting, and open dialogue at every stage of your partnership.",
    icon: "message",
  },
  {
    title: "Dedicated Account Managers",
    desc: "A single point of contact who knows your business and advocates for your success.",
    icon: "user",
  },
  {
    title: "ROI-Focused Campaigns",
    desc: "Every tactic is measured against outcomes that impact your bottom line.",
    icon: "dollar",
  },
  {
    title: "Continuous Optimization",
    desc: "We never set and forget — campaigns evolve with your market and performance data.",
    icon: "refresh",
  },
  {
    title: "Proven Growth Strategies",
    desc: "Battle-tested frameworks refined across hundreds of successful client engagements.",
    icon: "trending",
  },
  {
    title: "Long-Term Partnerships",
    desc: "We invest in relationships built on trust, results, and shared long-term vision.",
    icon: "handshake",
  },
] as const;

export const FEATURES_METRICS = [
  { n: 250, suffix: "+", label: "Projects Completed" },
  { n: 97, suffix: "%", label: "Client Retention" },
  { n: 12, suffix: "M+", label: "Revenue Generated" },
  { n: 500, suffix: "+", label: "Campaigns Managed" },
] as const;

export interface FeatureCaseStudy {
  industry: string;
  challenge: string;
  solution: string;
  metricLabel: string;
  n: number;
  suffix: string;
  gradient: [string, string];
  glow: string;
}

export const FEATURES_CASE_STUDIES: FeatureCaseStudy[] = [
  {
    industry: "SaaS · B2B",
    challenge: "Low brand visibility and inconsistent lead flow across channels.",
    solution: "Integrated SEO, content marketing, and LinkedIn ads with unified attribution.",
    metricLabel: "Organic Traffic",
    n: 180,
    suffix: "%",
    gradient: ["#131B3D", "#0a3d24"],
    glow: "#B6FFA1",
  },
  {
    industry: "Healthcare",
    challenge: "Outdated website and poor local search presence limiting patient acquisition.",
    solution: "Mobile-first redesign, local SEO, and Google Ads for high-intent keywords.",
    metricLabel: "Lead Growth",
    n: 240,
    suffix: "%",
    gradient: ["#131B3D", "#1b2a5e"],
    glow: "#FEFFA7",
  },
  {
    industry: "E-Commerce",
    challenge: "High cart abandonment and underperforming paid social campaigns.",
    solution: "CRO overhaul, retargeting funnels, and Meta creative testing at scale.",
    metricLabel: "Conversion Rate",
    n: 65,
    suffix: "%",
    gradient: ["#131B3D", "#3d1e0a"],
    glow: "#FF5C00",
  },
];
