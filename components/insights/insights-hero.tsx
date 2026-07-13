"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Bot, LineChart, Search, Sparkles, TrendingUp } from "lucide-react";

import { MagneticButton } from "@/components/shared/magnetic-button";

function InsightsVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div
        className="absolute -inset-10 -z-10 opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(182,255,161,0.25), transparent 55%), radial-gradient(circle at 80% 80%, rgba(255,92,0,0.25), transparent 55%)",
        }}
      />
      <div className="surface-card relative overflow-hidden rounded-3xl p-2">
        <div className="rounded-[22px] bg-[#0B1230] p-5 lg:p-6">
          <div className="mb-4 flex items-center justify-between text-xs text-foreground/50">
            <span className="flex items-center gap-2">
              <BarChart3 className="h-3.5 w-3.5 text-neon" /> Insights Dashboard
            </span>
            <span className="uppercase tracking-widest">Live</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Search, label: "SEO Score", value: "94" },
              { icon: Bot, label: "AI Signals", value: "12" },
              { icon: LineChart, label: "Reports", value: "28" },
              { icon: TrendingUp, label: "Growth", value: "+42%" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
              >
                <item.icon className="h-4 w-4 text-neon" />
                <div className="mt-2 text-[10px] uppercase tracking-widest text-foreground/50">
                  {item.label}
                </div>
                <div className="text-lg font-semibold">{item.value}</div>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 flex h-24 items-end gap-1.5">
            {[35, 55, 45, 70, 60, 85, 75, 95].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.7 + i * 0.08, duration: 0.8 }}
                className="flex-1 rounded-t-md"
                style={{
                  background:
                    i % 2 === 0
                      ? "linear-gradient(to top, #FF5C00, #FEFFA7)"
                      : "linear-gradient(to top, #B6FFA1, #6EE7FF)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function InsightsHero() {
  return (
    <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-foreground/80"
          >
            <Sparkles className="h-3.5 w-3.5 text-neon" />
            <span>Marketing insights & expert articles</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[60px]"
          >
            Insights That Help Your Business <span className="text-gradient">Grow Smarter.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70"
          >
            Stay ahead of the competition with expert insights, actionable marketing strategies,
            industry trends, SEO best practices, AI innovations, and growth-focused content from
            Peak Reach Digital.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <MagneticButton>
              <a href="#articles" className="btn-primary">
                Browse Articles <ArrowRight className="h-4 w-4" />
              </a>
            </MagneticButton>
            <a href="#insights-newsletter" className="btn-ghost hover:bg-white/5">
              Subscribe Newsletter <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
        <InsightsVisual />
      </div>
    </section>
  );
}
