"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

import { INSIGHT_RESOURCES } from "@/constants/insights";
import { FadeUp, Section } from "@/components/shared/section";

export function ResourcesSection() {
  return (
    <Section
      eyebrow="Free Resources"
      title={
        <>
          Tools to <span className="text-gradient">accelerate your growth.</span>
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {INSIGHT_RESOURCES.map((resource, i) => (
          <FadeUp key={resource.title} delay={i * 0.05}>
            <motion.div
              whileHover={{ y: -6 }}
              className="surface-card group flex h-full flex-col rounded-2xl p-6"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: [0, -4, 4, 0] }}
                className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5"
              >
                <resource.icon className="h-5 w-5" style={{ color: resource.color }} />
              </motion.div>
              <h3 className="mt-5 font-semibold tracking-tight">{resource.title}</h3>
              <p className="mt-2 flex-1 text-sm text-foreground/65">{resource.desc}</p>
              <motion.button
                type="button"
                whileHover={{ x: 4 }}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-neon"
              >
                <Download className="h-4 w-4" /> Download
              </motion.button>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
