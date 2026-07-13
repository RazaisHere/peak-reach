"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { WHY_US_ITEMS } from "@/constants/why-us";
import { FadeUp, Section } from "@/components/shared/section";

export function WhyUs() {
  return (
    <Section
      id="why"
      eyebrow="Why Peak Reach"
      title={
        <>
          Growth that&apos;s engineered, <span className="text-gradient">not guessed.</span>
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-3">
        {WHY_US_ITEMS.map((it, i) => (
          <FadeUp key={it.title} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group relative h-full overflow-hidden rounded-3xl p-8"
            >
              <div
                className="absolute -top-20 -right-20 h-52 w-52 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                style={{
                  background: `radial-gradient(closest-side, ${it.color}, transparent 70%)`,
                }}
              />
              <div className="relative">
                <motion.div
                  whileHover={{ rotate: [0, -6, 6, 0], scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/5"
                >
                  <it.icon className="h-6 w-6" style={{ color: it.color }} />
                </motion.div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{it.title}</h3>
                <p className="mt-3 text-foreground/70">{it.desc}</p>
                <div className="mt-8 flex items-center gap-2 text-sm text-neon opacity-0 transition-all duration-300 group-hover:opacity-100">
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
