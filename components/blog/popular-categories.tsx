"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { POPULAR_CATEGORIES } from "@/constants/blog";
import { FadeUp, Section } from "@/components/shared/section";

export function PopularCategories() {
  return (
    <Section
      eyebrow="Popular Categories"
      title={
        <>
          Explore by <span className="text-gradient">topic.</span>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {POPULAR_CATEGORIES.map((cat, i) => (
          <FadeUp key={cat.label} delay={i * 0.06}>
            <motion.a
              href="#blog-articles"
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group relative block overflow-hidden rounded-2xl p-5"
            >
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${cat.color}15, transparent 70%)`,
                }}
              />
              <motion.div
                whileHover={{ rotate: 8, scale: 1.1 }}
                className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5"
              >
                <cat.icon className="h-5 w-5" style={{ color: cat.color }} />
              </motion.div>
              <h3 className="relative mt-4 font-semibold tracking-tight">{cat.label}</h3>
              <p className="relative mt-1 text-xs text-foreground/50">{cat.count} articles</p>
              <ArrowUpRight className="absolute top-4 right-4 h-4 w-4 text-foreground/30 transition-all group-hover:text-neon" />
              <div
                className="absolute bottom-0 left-0 h-px w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "var(--gradient-highlight)" }}
              />
            </motion.a>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
