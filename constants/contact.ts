import {
  Calendar,
  Clock,
  Compass,
  Globe,
  Headphones,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface ContactInfoCard {
  icon: LucideIcon;
  title: string;
  lines: string[];
  href?: string;
  color: string;
}

export interface WhyContactCard {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialPlatform {
  name: string;
  handle: string;
  href: string;
  color: string;
  initial: string;
}

export const CONTACT_INFO: ContactInfoCard[] = [
  {
    icon: Mail,
    title: "Email",
    lines: ["hello@peakreachdigital.com"],
    href: "mailto:hello@peakreachdigital.com",
    color: "#B6FFA1",
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+1 (000) 000-0000"],
    href: "tel:+10000000000",
    color: "#FF5C00",
  },
  {
    icon: Clock,
    title: "Office Hours",
    lines: ["Monday – Friday", "9:00 AM – 6:00 PM"],
    color: "#FEFFA7",
  },
  {
    icon: MapPin,
    title: "Location",
    lines: ["Your City, Country"],
    color: "#6EE7FF",
  },
];

export const WHY_CONTACT: WhyContactCard[] = [
  {
    icon: Sparkles,
    title: "Free Strategy Session",
    desc: "Get a 30-minute consultation with a senior strategist — no obligation, just clarity.",
    color: "#FEFFA7",
  },
  {
    icon: Zap,
    title: "Fast Response",
    desc: "We respond to every inquiry within 24 hours, often much sooner.",
    color: "#B6FFA1",
  },
  {
    icon: Compass,
    title: "Custom Growth Plan",
    desc: "Walk away with tailored recommendations built for your goals and budget.",
    color: "#FF5C00",
  },
];

export const CONTACT_FAQ: FaqItem[] = [
  {
    question: "How quickly will you respond?",
    answer:
      "We aim to respond to all inquiries within 24 hours during business days. Urgent requests are prioritized and typically receive a reply within a few hours.",
  },
  {
    question: "Do you work internationally?",
    answer:
      "Yes. We partner with brands across North America, Europe, APAC, and beyond. Our team operates across time zones to keep campaigns moving.",
  },
  {
    question: "Can I request a custom proposal?",
    answer:
      "Absolutely. Share your goals, timeline, and budget in the contact form and we'll prepare a tailored proposal outlining channels, KPIs, and investment.",
  },
  {
    question: "Do you offer free consultations?",
    answer:
      "Yes — every new engagement starts with a free 30-minute strategy call. You'll get actionable insights whether or not we work together.",
  },
];

export const SOCIAL_PLATFORMS: SocialPlatform[] = [
  { name: "LinkedIn", handle: "@peakreachdigital", href: "#", color: "#0A66C2", initial: "in" },
  { name: "Facebook", handle: "@peakreachdigital", href: "#", color: "#1877F2", initial: "f" },
  { name: "Instagram", handle: "@peakreachdigital", href: "#", color: "#E4405F", initial: "ig" },
  { name: "X (Twitter)", handle: "@peakreachdigital", href: "#", color: "#E2F1EC", initial: "x" },
  { name: "YouTube", handle: "@peakreachdigital", href: "#", color: "#FF0000", initial: "yt" },
];

export const SERVICE_OPTIONS = [
  "SEO",
  "Google Ads",
  "Social Media Marketing",
  "Content Marketing",
  "Email Marketing",
  "Web Development",
  "Full-Stack Growth",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "Under $5,000 / month",
  "$5,000 – $15,000 / month",
  "$15,000 – $50,000 / month",
  "$50,000+ / month",
  "Not sure yet",
] as const;

export const OFFICE_DETAILS = {
  address: "123 Growth Avenue, Suite 400",
  city: "Your City, Country",
  parking: "Visitor parking available in the building garage. Street parking on Growth Avenue.",
  transport: "5-minute walk from Central Station. Bus routes 12, 45, and 78 stop nearby.",
  hours: "Monday – Friday, 9:00 AM – 6:00 PM",
};

export { Calendar, Globe, Headphones, MessageSquare };
