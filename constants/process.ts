import { Compass, Search, Settings2, TrendingUp, Zap, type LucideIcon } from "lucide-react";

export interface ProcessStep {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  { icon: Search, title: "Discovery", desc: "Deep audit of your funnel, ICP, and growth ceiling." },
  {
    icon: Compass,
    title: "Strategy",
    desc: "Quarterly roadmap with channels, KPIs, and experiments.",
  },
  {
    icon: Zap,
    title: "Execution",
    desc: "Senior pod ships weekly across every activated channel.",
  },
  {
    icon: Settings2,
    title: "Optimization",
    desc: "Attribution, CRO, and creative testing — always on.",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    desc: "Compounding pipeline that keeps outpacing forecasts.",
  },
];
