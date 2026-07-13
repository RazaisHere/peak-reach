"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  LineChart,
  Mail,
  MessageSquare,
  Phone,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import { MagneticButton } from "@/components/shared/magnetic-button";

function ContactVisual() {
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
              <MessageSquare className="h-3.5 w-3.5 text-neon" />
              Client Communication Hub
            </div>
            <div className="text-[10px] uppercase tracking-widest text-foreground/40">Online</div>
          </div>

          <div className="space-y-3">
            {[
              {
                icon: Mail,
                from: "Sarah M.",
                msg: "Strategy call confirmed for Thursday",
                time: "2m",
              },
              {
                icon: Phone,
                from: "James R.",
                msg: "Proposal sent — awaiting feedback",
                time: "1h",
              },
              { icon: BarChart3, from: "Analytics", msg: "Q4 report ready for review", time: "3h" },
            ].map((item, i) => (
              <motion.div
                key={item.from}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.15 }}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3"
              >
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-neon/10">
                  <item.icon className="h-3.5 w-3.5 text-neon" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium">{item.from}</span>
                    <span className="text-[10px] text-foreground/40">{item.time}</span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-foreground/60">{item.msg}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="text-foreground/60">Engagement metrics</span>
              <span className="text-neon">▲ 94% satisfaction</span>
            </div>
            <div className="flex h-24 items-end justify-between gap-2">
              {[55, 72, 68, 85, 78, 92, 88].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 1, delay: 0.8 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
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

          <div className="mt-4 flex items-center gap-2 text-xs text-foreground/50">
            <LineChart className="h-3.5 w-3.5 text-neon" />
            <span>Real-time collaboration & reporting</span>
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="surface-card absolute top-10 -left-4 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <div className="text-xs text-foreground/50">Avg. response</div>
        <div className="text-sm font-semibold text-neon">&lt; 4 hours</div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="surface-card absolute -right-4 bottom-10 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <div className="text-xs text-foreground/50">Active clients</div>
        <div className="text-sm font-semibold">240+ worldwide</div>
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

export function ContactHero() {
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
            <span>Get in touch with our team</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[68px]"
          >
            Let&apos;s Build Something <span className="text-gradient">Amazing Together.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70"
          >
            Whether you&apos;re looking to increase traffic, generate leads, or scale your business,
            our team is here to help you achieve measurable digital growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <MagneticButton>
              <Link href="#contact-form" className="btn-primary">
                Book a Free Consultation <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
            <a href="#contact-info" className="btn-ghost hover:bg-white/5">
              Get in Touch <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <ContactVisual />
      </div>
    </section>
  );
}
