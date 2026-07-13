import type { LucideIcon } from "lucide-react";

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface StatItem {
  n: number;
  suffix: string;
  label: string;
}

export interface CaseMetric {
  k: string;
  v: string;
}

export interface CaseStudy {
  tag: string;
  title: string;
  metrics: CaseMetric[];
  hues: [string, string];
  glow: string;
}

export interface Testimonial {
  q: string;
  name: string;
  role: string;
  company: string;
  initial: string;
}

export interface SectionProps {
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  children: React.ReactNode;
}
