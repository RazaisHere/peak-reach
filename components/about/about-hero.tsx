"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  LineChart,
  Megaphone,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";

import { MagneticButton } from "@/components/shared/magnetic-button";

function TeamVisual() {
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
              <Users className="h-3.5 w-3.5 text-neon" />
              Team Collaboration
            </div>
            <div className="text-[10px] uppercase tracking-widest text-foreground/40">
              Live · Q4
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: BarChart3, label: "Analytics", value: "Real-time" },
              { icon: LineChart, label: "Growth", value: "+218%" },
              { icon: Megaphone, label: "Campaigns", value: "12 Active" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-center"
              >
                <item.icon className="mx-auto h-4 w-4 text-neon" />
                <div className="mt-2 text-[10px] uppercase tracking-widest text-foreground/50">
                  {item.label}
                </div>
                <div className="mt-1 text-sm font-semibold">{item.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="text-foreground/60">Marketing performance</span>
              <span className="text-neon">▲ 94% on target</span>
            </div>
            <div className="flex h-28 items-end justify-between gap-2">
              {[40, 65, 50, 80, 70, 95, 85].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full rounded-t-md"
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

          <div className="mt-4 flex items-center gap-3">
            {["#B6FFA1", "#FEFFA7", "#FF5C00", "#6EE7FF"].map((c, i) => (
              <motion.div
                key={c}
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#090E24] text-[10px] font-bold text-[#090E24]"
                style={{ background: c }}
              >
                {["SM", "JR", "EC", "MT"][i]}
              </motion.div>
            ))}
            <span className="text-xs text-foreground/50">Strategy session in progress</span>
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="surface-card absolute top-12 -left-4 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <div className="text-xs text-foreground/50">Lead quality</div>
        <div className="text-sm font-semibold text-neon">+64% this quarter</div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="surface-card absolute -right-4 bottom-8 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <div className="text-xs text-foreground/50">Client NPS</div>
        <div className="text-sm font-semibold">72 · Excellent</div>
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

export function AboutHero() {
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
            <span>About Peak Reach Digital</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[68px]"
          >
            Empowering Businesses to <span className="text-gradient">Reach Their Peak.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70"
          >
            Peak Reach Digital is a results-driven digital marketing agency dedicated to helping
            businesses increase visibility, generate qualified leads, and achieve sustainable growth
            through innovative digital strategies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <MagneticButton>
              <Link href="/#cta" className="btn-primary">
                Schedule a Free Consultation <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
            <Link href="/#services" className="btn-ghost hover:bg-white/5">
              Explore Our Services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        <TeamVisual />
      </div>
    </section>
  );
}
