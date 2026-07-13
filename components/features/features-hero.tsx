"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Bot, LineChart, Sparkles, TrendingUp, Zap } from "lucide-react";
import Link from "next/link";

import { MagneticButton } from "@/components/shared/magnetic-button";

function FeaturesVisual() {
  const modules = [
    { icon: Bot, label: "AI Engine", status: "Active" },
    { icon: BarChart3, label: "Analytics", status: "Live" },
    { icon: LineChart, label: "Reports", status: "Real-time" },
    { icon: TrendingUp, label: "Growth", status: "+42%" },
  ];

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
              <Zap className="h-3.5 w-3.5 text-neon" /> Growth Platform
            </span>
            <span className="uppercase tracking-widest">Live</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {modules.map((mod, i) => (
              <motion.div
                key={mod.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
              >
                <mod.icon className="h-4 w-4 text-neon" />
                <div className="mt-2 text-[10px] uppercase tracking-widest text-foreground/50">
                  {mod.label}
                </div>
                <div className="text-sm font-semibold text-neon">{mod.status}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 flex h-24 items-end gap-1.5">
            {[30, 55, 45, 70, 60, 85, 75, 95, 80, 100].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.7 + i * 0.06, duration: 0.8 }}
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

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: "Automation", value: "24/7" },
              { label: "Channels", value: "12+" },
              { label: "ROI", value: "4.8×" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/5 bg-white/[0.02] p-2 text-center"
              >
                <div className="text-[10px] text-foreground/50">{stat.label}</div>
                <div className="text-sm font-semibold">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="surface-card absolute top-10 -left-4 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <div className="text-xs text-foreground/50">AI optimization</div>
        <div className="text-sm font-semibold text-neon">+38% efficiency</div>
      </motion.div>
    </motion.div>
  );
}

export function FeaturesHero() {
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
            <span>Capabilities & advantages</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[60px]"
          >
            Powerful Features Designed to{" "}
            <span className="text-gradient">Accelerate Your Growth</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70"
          >
            Peak Reach Digital combines creativity, technology, data, and strategy to deliver
            measurable business growth through innovative digital marketing solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <MagneticButton>
              <Link href="/services" className="btn-primary">
                Explore Our Services <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
            <Link href="/contact" className="btn-ghost hover:bg-white/5">
              Book Free Consultation <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        <FeaturesVisual />
      </div>
    </section>
  );
}
