"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  LineChart,
  Megaphone,
  Search,
  Shield,
  Smartphone,
  Target,
  Zap,
} from "lucide-react";

import { FadeUp, Section } from "@/components/shared/section";
import { FEATURES_GRID } from "@/constants/features-page";

const ICONS = {
  chart: BarChart3,
  bot: Bot,
  report: LineChart,
  target: Target,
  zap: Zap,
  mobile: Smartphone,
  search: Search,
  channels: Megaphone,
  shield: Shield,
} as const;

export function FeaturesGrid() {
  return (
    <Section
      id="features-grid"
      eyebrow="Core Features"
      title={
        <>
          Built for growth. <span className="text-gradient">Engineered for results.</span>
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES_GRID.map((feature, i) => {
          const Icon = ICONS[feature.icon];
          return (
            <FadeUp key={feature.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="surface-card group relative h-full overflow-hidden rounded-2xl p-6"
              >
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 0%, rgba(182,255,161,0.1), transparent 65%)",
                  }}
                />
                <motion.div
                  whileHover={{ scale: 1.08, rotate: 3 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="relative grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5"
                >
                  <Icon className="h-5 w-5 text-neon" />
                </motion.div>
                <h3 className="relative mt-4 font-semibold tracking-tight">{feature.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-foreground/65">
                  {feature.desc}
                </p>
                <div
                  className="absolute bottom-0 left-0 h-px w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "var(--gradient-highlight)" }}
                />
              </motion.div>
            </FadeUp>
          );
        })}
      </div>
    </Section>
  );
}
