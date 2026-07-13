"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CreditCard,
  LineChart,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import Link from "next/link";

import { MagneticButton } from "@/components/shared/magnetic-button";

function PricingVisual() {
  const tiers = [
    { name: "Startup", price: "$59", color: "#B6FFA1" },
    { name: "Scaleup", price: "$199", color: "#FEFFA7", popular: true },
    { name: "Enterprise", price: "$299", color: "#FF5C00" },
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
              <CreditCard className="h-3.5 w-3.5 text-neon" /> Pricing Overview
            </span>
            <span className="uppercase tracking-widest">Live</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.12 }}
                className={`relative rounded-xl border p-3 text-center ${
                  tier.popular
                    ? "border-[#FEFFA7]/40 bg-[#FEFFA7]/5 shadow-[0_0_20px_rgba(254,255,167,0.15)]"
                    : "border-white/5 bg-white/[0.02]"
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-[#FF5C00] px-2 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-white">
                    Popular
                  </span>
                )}
                <div className="text-[10px] uppercase tracking-widest text-foreground/50">
                  {tier.name}
                </div>
                <div className="mt-1 text-lg font-bold" style={{ color: tier.color }}>
                  {tier.price}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 flex h-20 items-end gap-1.5">
            {[40, 65, 55, 80, 70, 95, 85, 100].map((h, i) => (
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

          <div className="mt-4 grid grid-cols-2 gap-2">
            {[
              { icon: BarChart3, label: "ROI", value: "+240%" },
              { icon: TrendingUp, label: "Growth", value: "4.8×" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2"
              >
                <stat.icon className="h-3.5 w-3.5 text-neon" />
                <div>
                  <div className="text-[10px] text-foreground/50">{stat.label}</div>
                  <div className="text-sm font-semibold">{stat.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-xl border border-neon/20 bg-neon/5 px-3 py-2 text-xs">
            <Zap className="h-3.5 w-3.5 text-neon" />
            <span className="text-foreground/70">All plans include free SSL & mobile design</span>
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="surface-card absolute top-10 -left-4 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <div className="flex items-center gap-2 text-xs text-foreground/50">
          <LineChart className="h-3.5 w-3.5 text-neon" />
          Avg. client ROI
        </div>
        <div className="text-sm font-semibold text-neon">+180%</div>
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

export function PricingHero() {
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
            <span>Transparent pricing · No hidden fees</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[60px]"
          >
            Simple Pricing. <span className="text-gradient">Powerful Results.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70"
          >
            Choose a plan designed to help your business grow online. Whether you&apos;re just
            starting out or scaling rapidly, Peak Reach Digital has a solution tailored to your
            goals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <MagneticButton>
              <a href="#pricing-plans" className="btn-primary">
                Start Your Project <ArrowRight className="h-4 w-4" />
              </a>
            </MagneticButton>
            <Link href="/contact" className="btn-ghost hover:bg-white/5">
              Contact Sales <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        <PricingVisual />
      </div>
    </section>
  );
}
