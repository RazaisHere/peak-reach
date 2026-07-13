"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Headphones,
  LineChart,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import { MagneticButton } from "@/components/shared/magnetic-button";

function FaqVisual() {
  const items = [
    { icon: MessageCircle, label: "Live Chat", status: "Online" },
    { icon: Headphones, label: "Support", status: "24/7" },
    { icon: BarChart3, label: "Analytics", status: "Active" },
    { icon: LineChart, label: "Reports", status: "Weekly" },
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
              <Headphones className="h-3.5 w-3.5 text-neon" /> Support Center
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-neon animate-pulse" />
              Online
            </span>
          </div>

          <div className="space-y-2">
            {items.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3"
              >
                <span className="flex items-center gap-2 text-sm text-foreground/70">
                  <item.icon className="h-4 w-4 text-neon" />
                  {item.label}
                </span>
                <span className="text-xs font-medium text-neon">{item.status}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-4 rounded-xl border border-neon/20 bg-neon/5 p-4"
          >
            <div className="flex items-start gap-3">
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-neon/20 text-xs font-bold text-neon">
                PR
              </div>
              <div>
                <div className="text-xs font-medium text-foreground/80">Peak Reach Support</div>
                <p className="mt-1 text-xs leading-relaxed text-foreground/60">
                  Hi! How can we help you grow your business today?
                </p>
              </div>
            </div>
          </motion.div>

          <div className="mt-4 flex h-16 items-end gap-1.5">
            {[50, 70, 45, 85, 60, 95, 75, 88].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.8 + i * 0.07, duration: 0.7 }}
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

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="surface-card absolute top-12 -left-4 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <div className="text-xs text-foreground/50">Avg. response time</div>
        <div className="text-sm font-semibold text-neon">&lt; 2 hours</div>
      </motion.div>
    </motion.div>
  );
}

export function FaqHero() {
  return (
    <section className="relative pt-36 pb-12 lg:pt-44 lg:pb-16">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-foreground/80"
          >
            <Sparkles className="h-3.5 w-3.5 text-neon" />
            <span>Help center & support</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[60px]"
          >
            Frequently Asked <span className="text-gradient">Questions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70"
          >
            Have questions about our services or how we work? Find answers to the most common
            questions about Peak Reach Digital, our process, pricing, and how we help businesses
            grow online.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <MagneticButton>
              <Link href="/contact" className="btn-primary">
                Contact Our Team <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
            <Link href="/contact" className="btn-ghost hover:bg-white/5">
              Book Free Consultation <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        <FaqVisual />
      </div>
    </section>
  );
}
