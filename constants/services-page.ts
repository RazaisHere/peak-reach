import {
  BarChart3,
  Brain,
  Building2,
  Check,
  Code2,
  GraduationCap,
  Heart,
  Home,
  Hotel,
  Landmark,
  LineChart,
  Mails,
  Megaphone,
  Palette,
  PenTool,
  Search,
  ShoppingCart,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface ServiceDetail {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  benefits: string[];
  color: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  desc: string;
}

export interface WhyChooseItem {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
}

export interface Industry {
  icon: LucideIcon;
  name: string;
  color: string;
}

export interface ServiceTestimonial {
  quote: string;
  name: string;
  company: string;
  role: string;
  initial: string;
  gradient: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ResultStat {
  n: number;
  suffix: string;
  label: string;
}

export const SERVICES_DETAILED: ServiceDetail[] = [
  {
    id: "seo",
    icon: Search,
    title: "Search Engine Optimization (SEO)",
    description:
      "Improve your search engine rankings, increase organic traffic, and generate qualified leads through technical SEO, on-page optimization, keyword research, and content strategy.",
    benefits: [
      "Higher Google rankings",
      "More organic traffic",
      "Long-term growth",
      "Increased visibility",
    ],
    color: "#B6FFA1",
  },
  {
    id: "ppc",
    icon: Target,
    title: "Pay-Per-Click Advertising (Google & Meta Ads)",
    description:
      "Generate immediate results with highly targeted advertising campaigns optimized for maximum return on investment.",
    benefits: [
      "High-quality leads",
      "Lower acquisition costs",
      "Better ROI",
      "Real-time campaign optimization",
    ],
    color: "#FF5C00",
  },
  {
    id: "social",
    icon: Megaphone,
    title: "Social Media Marketing",
    description:
      "Build brand awareness and engage your audience through strategic social media campaigns across major platforms.",
    benefits: ["Brand growth", "Audience engagement", "Consistent content", "Community building"],
    color: "#FEFFA7",
  },
  {
    id: "content",
    icon: PenTool,
    title: "Content Marketing",
    description:
      "Create valuable, engaging, and SEO-friendly content that attracts visitors and converts them into loyal customers.",
    benefits: ["Authority building", "Organic traffic", "Lead generation", "Better engagement"],
    color: "#6EE7FF",
  },
  {
    id: "email",
    icon: Mails,
    title: "Email Marketing",
    description:
      "Develop automated email campaigns that nurture leads, retain customers, and increase revenue.",
    benefits: [
      "Higher customer retention",
      "Personalized communication",
      "Increased conversions",
      "Marketing automation",
    ],
    color: "#B6FFA1",
  },
  {
    id: "web",
    icon: Code2,
    title: "Website Design & Development",
    description:
      "Design fast, responsive, conversion-focused websites optimized for user experience, SEO, and performance.",
    benefits: ["Modern UI/UX", "Mobile responsive", "Fast loading", "SEO optimized"],
    color: "#FF5C00",
  },
  {
    id: "branding",
    icon: Palette,
    title: "Branding & Creative Design",
    description:
      "Create memorable brand identities through logo design, visual identity systems, messaging, and creative assets.",
    benefits: [
      "Strong brand recognition",
      "Professional identity",
      "Consistent branding",
      "Better customer trust",
    ],
    color: "#FEFFA7",
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "Analytics & Performance Tracking",
    description:
      "Measure campaign success using advanced analytics dashboards, reporting, and performance optimization.",
    benefits: ["Actionable insights", "Better decisions", "Improved ROI", "Transparent reporting"],
    color: "#6EE7FF",
  },
];

export const SERVICES_PROCESS: ProcessStep[] = [
  {
    step: 1,
    title: "Discovery",
    desc: "Understand your goals, audience, and competitive landscape.",
  },
  {
    step: 2,
    title: "Research & Audit",
    desc: "Deep-dive into channels, analytics, and growth opportunities.",
  },
  {
    step: 3,
    title: "Strategy Development",
    desc: "Build a customized roadmap with KPIs, channels, and timelines.",
  },
  {
    step: 4,
    title: "Campaign Launch",
    desc: "Execute across activated channels with senior oversight.",
  },
  {
    step: 5,
    title: "Optimization",
    desc: "Test, refine, and scale what works — kill what doesn't.",
  },
  {
    step: 6,
    title: "Reporting & Growth",
    desc: "Transparent dashboards and compounding improvements every quarter.",
  },
];

export const SERVICES_WHY_CHOOSE: WhyChooseItem[] = [
  {
    icon: LineChart,
    title: "Data-Driven Marketing",
    desc: "Every decision backed by analytics, attribution, and real performance data.",
    color: "#B6FFA1",
  },
  {
    icon: Users,
    title: "Experienced Specialists",
    desc: "Senior channel experts with years of cross-industry campaign experience.",
    color: "#FEFFA7",
  },
  {
    icon: BarChart3,
    title: "Transparent Reporting",
    desc: "Weekly scorecards and dashboards you can share with leadership.",
    color: "#FF5C00",
  },
  {
    icon: Brain,
    title: "Customized Strategies",
    desc: "Tailored roadmaps built for your ICP, goals, and budget — never templates.",
    color: "#6EE7FF",
  },
  {
    icon: Target,
    title: "Continuous Optimization",
    desc: "Always-on testing and refinement to maximize ROI across every channel.",
    color: "#B6FFA1",
  },
  {
    icon: Check,
    title: "Dedicated Account Managers",
    desc: "A responsive senior pod that ships weekly and answers within hours.",
    color: "#FEFFA7",
  },
];

export const INDUSTRIES: Industry[] = [
  { icon: Heart, name: "Healthcare", color: "#FF5C00" },
  { icon: Home, name: "Real Estate", color: "#B6FFA1" },
  { icon: ShoppingCart, name: "E-Commerce", color: "#FEFFA7" },
  { icon: Brain, name: "Technology", color: "#6EE7FF" },
  { icon: GraduationCap, name: "Education", color: "#B6FFA1" },
  { icon: Landmark, name: "Finance", color: "#FF5C00" },
  { icon: Hotel, name: "Hospitality", color: "#FEFFA7" },
  { icon: Building2, name: "Professional Services", color: "#6EE7FF" },
];

export const SERVICES_RESULTS: ResultStat[] = [
  { n: 250, suffix: "+", label: "Successful Projects" },
  { n: 97, suffix: "%", label: "Client Retention" },
  { n: 12, suffix: "M+", label: "Revenue Generated" },
  { n: 20, suffix: "+", label: "Marketing Specialists" },
];

export const SERVICES_TESTIMONIALS: ServiceTestimonial[] = [
  {
    quote:
      "Peak Reach transformed our organic channel. Traffic up 4× and our cost per lead dropped 60% in six months.",
    name: "Maya Chen",
    company: "Kaia",
    role: "VP Growth",
    initial: "MC",
    gradient: "linear-gradient(135deg, #FEFFA7, #B6FFA1)",
  },
  {
    quote:
      "The paid media team scaled our Meta campaigns 6× without CAC drift. Best agency partnership we've had.",
    name: "Daniel Park",
    company: "Northwind",
    role: "Founder & CEO",
    initial: "DP",
    gradient: "linear-gradient(135deg, #B6FFA1, #FF5C00)",
  },
  {
    quote:
      "Their content and SEO strategy built category authority we couldn't achieve in-house. Pipeline tripled.",
    name: "Priya Rao",
    company: "Vertex",
    role: "CMO",
    initial: "PR",
    gradient: "linear-gradient(135deg, #6EE7FF, #B6FFA1)",
  },
];

export const SERVICES_FAQ: ServiceFaqItem[] = [
  {
    question: "What industries do you specialize in?",
    answer:
      "We serve healthcare, real estate, e-commerce, technology, education, finance, hospitality, and professional services — with tailored strategies for each vertical's unique buyer journey.",
  },
  {
    question: "How long before I see results?",
    answer:
      "Paid media can deliver leads within weeks. SEO and content typically show meaningful traction in 3–6 months, with compounding growth over 12+ months. We set clear milestones from day one.",
  },
  {
    question: "Do you offer customized marketing plans?",
    answer:
      "Every engagement is custom-built. We audit your funnel, define KPIs, and create a roadmap aligned with your goals, budget, and timeline — no one-size-fits-all packages.",
  },
  {
    question: "Can I choose individual services?",
    answer:
      "Yes. You can start with a single channel like SEO or Google Ads, or engage us for full-stack growth. We'll recommend the right mix based on your objectives.",
  },
  {
    question: "How do you measure campaign success?",
    answer:
      "We track pipeline, revenue, ROAS, CAC, LTV, and channel-specific KPIs. Vanity metrics are replaced with a scoreboard your leadership team actually cares about.",
  },
  {
    question: "Do you provide monthly reports?",
    answer:
      "Yes — weekly dashboards and monthly executive summaries with clear insights, wins, and next-step recommendations. Full transparency, always.",
  },
];

export const SERVICES_OVERVIEW =
  "Every business is unique. That's why we don't offer cookie-cutter packages — we build customized marketing strategies tailored to your goals, industry, budget, and growth stage. Whether you need one channel or a full-stack growth engine, we design a plan that delivers measurable results.";
