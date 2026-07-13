"use client";

import { motion } from "framer-motion";
import { DollarSign, Handshake, MessageSquare, RefreshCw, TrendingUp, User } from "lucide-react";

import { FadeUp, Section } from "@/components/shared/section";
import { FEATURES_WHY_CHOOSE } from "@/constants/features-page";

const ICONS = {
  message: MessageSquare,
  user: User,
  dollar: DollarSign,
  refresh: RefreshCw,
  trending: TrendingUp,
  handshake: Handshake,
} as const;

export function FeaturesWhyChoose() {
  return (
    <Section
      eyebrow="Why Businesses Choose Us"
      title={
        <>
          The Peak Reach <span className="text-gradient">advantage.</span>
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES_WHY_CHOOSE.map((item, i) => {
          const Icon = ICONS[item.icon];
          return (
            <FadeUp key={item.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="surface-card group relative overflow-hidden rounded-2xl p-6"
              >
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 0%, rgba(182,255,161,0.08), transparent 70%)",
                  }}
                />
                <div className="relative grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5">
                  <Icon className="h-5 w-5 text-neon" />
                </div>
                <h3 className="relative mt-4 font-semibold tracking-tight">{item.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-foreground/65">
                  {item.desc}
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
