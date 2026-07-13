"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Laptop, LineChart, PenLine, Sparkles } from "lucide-react";

import { MagneticButton } from "@/components/shared/magnetic-button";

function BlogVisual() {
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
              <Laptop className="h-3.5 w-3.5 text-neon" /> Editorial Hub
            </span>
            <span className="uppercase tracking-widest">Live</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: PenLine, label: "Articles", value: "120+" },
              { icon: BarChart3, label: "Readers", value: "45K" },
              { icon: LineChart, label: "Trending", value: "AI" },
              { icon: Sparkles, label: "Weekly", value: "New" },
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
                <div className="text-sm font-semibold">{item.value}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 flex h-20 items-end gap-1.5">
            {[40, 65, 50, 80, 55, 90, 70, 95].map((h, i) => (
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

          <div className="mt-4 rounded-xl border border-neon/20 bg-neon/5 px-3 py-2 text-xs text-foreground/70">
            Latest: AI Marketing Trends for 2026
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="surface-card absolute top-10 -left-4 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <div className="text-xs text-foreground/50">New this week</div>
        <div className="text-sm font-semibold text-neon">3 articles</div>
      </motion.div>
    </motion.div>
  );
}

export function BlogHero() {
  return (
    <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-foreground/80"
          >
            <Sparkles className="h-3.5 w-3.5 text-neon" />
            <span>Digital marketing publication</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[60px]"
          >
            Digital Marketing Insights & <span className="text-gradient">Industry News</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70"
          >
            Discover expert articles, actionable strategies, SEO guides, AI marketing trends, and
            business growth insights from the Peak Reach Digital team.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <MagneticButton>
              <a href="#blog-articles" className="btn-primary">
                Explore Articles <ArrowRight className="h-4 w-4" />
              </a>
            </MagneticButton>
            <a href="#blog-newsletter" className="btn-ghost hover:bg-white/5">
              Subscribe Now <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <BlogVisual />
      </div>
    </section>
  );
}
