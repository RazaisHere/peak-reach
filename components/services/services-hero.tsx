"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  LineChart,
  Megaphone,
  Search,
  Share2,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import Link from "next/link";

import { MagneticButton } from "@/components/shared/magnetic-button";

function ServicesVisual() {
  const channels = [
    { icon: Search, label: "SEO", pct: 92 },
    { icon: Megaphone, label: "Paid Ads", pct: 88 },
    { icon: Share2, label: "Social", pct: 76 },
    { icon: BarChart3, label: "Analytics", pct: 95 },
    { icon: Bot, label: "AI", pct: 84 },
    { icon: Zap, label: "Automation", pct: 90 },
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
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-foreground/50">
              <LineChart className="h-3.5 w-3.5 text-neon" />
              Growth Command Center
            </div>
            <div className="text-[10px] uppercase tracking-widest text-foreground/40">Live</div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Traffic", value: "+218%", color: "#B6FFA1" },
              { label: "Leads", value: "3.2K", color: "#FEFFA7" },
              { label: "ROAS", value: "6.8×", color: "#FF5C00" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-center"
              >
                <div className="text-[10px] uppercase tracking-widest text-foreground/50">
                  {stat.label}
                </div>
                <div className="mt-1 text-xl font-semibold" style={{ color: stat.color }}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-3">
            {channels.map((ch, i) => (
              <div key={ch.label} className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-foreground/70">
                    <ch.icon className="h-3.5 w-3.5 text-neon" />
                    {ch.label}
                  </span>
                  <span className="text-foreground/80">{ch.pct}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${ch.pct}%` }}
                    transition={{ duration: 1.2, delay: 0.6 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full"
                    style={{ background: "var(--gradient-highlight)" }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-neon/20 bg-neon/5 px-3 py-2 text-xs">
            <TrendingUp className="h-3.5 w-3.5 text-neon" />
            <span className="text-foreground/70">All channels optimized · +41% avg. uplift</span>
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="surface-card absolute top-12 -left-4 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <div className="text-xs text-foreground/50">Campaigns active</div>
        <div className="text-sm font-semibold text-neon">24 channels</div>
      </motion.div>

      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -inset-8 -z-10 rounded-full border border-dashed border-white/5"
      />
    </motion.div>
  );
}

export function ServicesHero() {
  return (
    <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-foreground/80"
          >
            <Sparkles className="h-3.5 w-3.5 text-neon" />
            <span>Full-stack digital marketing services</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[60px]"
          >
            Digital Marketing Services That Drive{" "}
            <span className="text-gradient">Real Business Growth</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70"
          >
            From SEO and paid advertising to branding and web development, Peak Reach Digital
            delivers data-driven marketing solutions that help businesses attract more customers,
            increase conversions, and achieve sustainable growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <MagneticButton>
              <Link href="/contact" className="btn-primary">
                Book a Free Strategy Call <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
            <a href="#services-process" className="btn-ghost hover:bg-white/5">
              View Our Process <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <ServicesVisual />
      </div>
    </section>
  );
}
