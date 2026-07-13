"use client";

import { motion } from "framer-motion";

import { INDUSTRIES } from "@/constants/services-page";
import { FadeUp, Section } from "@/components/shared/section";

export function ServicesIndustries() {
  return (
    <Section
      eyebrow="Industries We Serve"
      title={
        <>
          Deep expertise. <span className="text-gradient">Across verticals.</span>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {INDUSTRIES.map((industry, i) => (
          <FadeUp key={industry.name} delay={i * 0.05}>
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group relative cursor-default overflow-hidden rounded-2xl p-6 text-center"
            >
              <div
                className="absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
                style={{
                  background: `radial-gradient(closest-side, ${industry.color}, transparent 70%)`,
                }}
              />
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }}
                className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/5"
              >
                <industry.icon className="h-6 w-6" style={{ color: industry.color }} />
              </motion.div>
              <h3 className="relative mt-4 font-semibold tracking-tight">{industry.name}</h3>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
