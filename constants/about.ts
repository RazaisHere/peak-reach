import {
  Eye,
  Handshake,
  Heart,
  Lightbulb,
  RefreshCw,
  Rocket,
  Shield,
  Target,
  type LucideIcon,
} from "lucide-react";

export interface AboutHighlight {
  label: string;
  desc: string;
}

export interface CoreValue {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
}

export interface WhyChooseItem {
  title: string;
  desc: string;
}

export interface TeamMember {
  name: string;
  role: string;
  desc: string;
  initial: string;
  gradient: string;
}

export interface AchievementStat {
  n: number;
  suffix: string;
  label: string;
}

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    label: "Passion for innovation",
    desc: "We stay ahead of channel shifts, tools, and creative trends so your brand never falls behind.",
  },
  {
    label: "Long-term client partnerships",
    desc: "We measure success in years, not months — building trust through consistency and transparency.",
  },
  {
    label: "Measurable results",
    desc: "Every campaign ties back to pipeline, revenue, and retention — the metrics that matter.",
  },
  {
    label: "Creative thinking",
    desc: "Bold ideas backed by data, designed to earn attention and outperform bigger budgets.",
  },
  {
    label: "Continuous optimization",
    desc: "We test, learn, and refine relentlessly so growth compounds quarter after quarter.",
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "Pushing boundaries with fresh strategies and emerging technologies.",
    color: "#FEFFA7",
  },
  {
    icon: Eye,
    title: "Transparency",
    desc: "Clear reporting, honest communication, and no hidden agendas.",
    color: "#B6FFA1",
  },
  {
    icon: Shield,
    title: "Integrity",
    desc: "Doing right by our clients, their customers, and their brands.",
    color: "#FF5C00",
  },
  {
    icon: Handshake,
    title: "Collaboration",
    desc: "Working as an extension of your team, not a distant vendor.",
    color: "#6EE7FF",
  },
  {
    icon: Heart,
    title: "Customer Success",
    desc: "Your wins are our wins — we celebrate growth together.",
    color: "#B6FFA1",
  },
  {
    icon: RefreshCw,
    title: "Continuous Improvement",
    desc: "Always learning, testing, and refining for better outcomes.",
    color: "#FEFFA7",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: "Data-Driven Decisions",
    desc: "Every recommendation is backed by analytics, attribution, and real performance data.",
  },
  {
    title: "Experienced Marketing Specialists",
    desc: "Senior strategists and channel experts with years of cross-industry experience.",
  },
  {
    title: "ROI-Focused Campaigns",
    desc: "We optimize for return on investment, not vanity metrics or impressions alone.",
  },
  {
    title: "Transparent Reporting",
    desc: "Weekly dashboards and clear scorecards you can share with leadership.",
  },
  {
    title: "Customized Strategies",
    desc: "No cookie-cutter playbooks — every roadmap is built for your ICP and goals.",
  },
  {
    title: "Dedicated Support",
    desc: "A responsive senior pod that ships weekly and answers within hours, not days.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Sarah Mitchell",
    role: "Founder & CEO",
    desc: "15+ years scaling B2B and DTC brands through performance marketing.",
    initial: "SM",
    gradient: "linear-gradient(135deg, #FEFFA7, #B6FFA1)",
  },
  {
    name: "James Rivera",
    role: "Head of Strategy",
    desc: "Former agency director specializing in full-funnel growth architecture.",
    initial: "JR",
    gradient: "linear-gradient(135deg, #B6FFA1, #FF5C00)",
  },
  {
    name: "Emily Chen",
    role: "Director of SEO",
    desc: "Technical SEO and content systems that compound organic traffic.",
    initial: "EC",
    gradient: "linear-gradient(135deg, #6EE7FF, #B6FFA1)",
  },
  {
    name: "Marcus Thompson",
    role: "Paid Media Lead",
    desc: "Meta, Google, and LinkedIn campaigns optimized for ROAS at scale.",
    initial: "MT",
    gradient: "linear-gradient(135deg, #FF5C00, #FEFFA7)",
  },
];

export const ABOUT_ACHIEVEMENTS: AchievementStat[] = [
  { n: 250, suffix: "+", label: "Successful Projects" },
  { n: 97, suffix: "%", label: "Client Retention" },
  { n: 12, suffix: "M+", label: "Revenue Generated" },
  { n: 50, suffix: "+", label: "Industries Served" },
];

export const MISSION_VISION = {
  mission: {
    icon: Target,
    title: "Mission",
    desc: "Deliver measurable digital growth using strategic marketing, creativity, and data-driven decision making.",
  },
  vision: {
    icon: Rocket,
    title: "Vision",
    desc: "Become a trusted global digital marketing partner helping brands achieve long-term success.",
  },
} as const;
