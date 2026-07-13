"use client";

import { motion } from "framer-motion";

import { CORE_VALUES } from "@/constants/about";
import { FadeUp, Section } from "@/components/shared/section";

export function CoreValues() {
  return (
    <Section
      eyebrow="Core Values"
      title={
        <>
          The principles that <span className="text-gradient">guide everything we do.</span>
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CORE_VALUES.map((value, i) => (
          <FadeUp key={value.title} delay={i * 0.05}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group relative h-full overflow-hidden rounded-2xl p-6"
            >
              <div
                className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                style={{
                  background: `radial-gradient(closest-side, ${value.color}, transparent 70%)`,
                }}
              />
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: [0, -4, 4, 0] }}
                  transition={{ duration: 0.5 }}
                  className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5"
                >
                  <value.icon className="h-5 w-5" style={{ color: value.color }} />
                </motion.div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{value.title}</h3>
                <p className="mt-2 text-sm text-foreground/70">{value.desc}</p>
              </div>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
