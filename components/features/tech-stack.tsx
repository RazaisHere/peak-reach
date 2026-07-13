"use client";

import { motion } from "framer-motion";

import { FadeUp, Section } from "@/components/shared/section";
import { TECH_STACK } from "@/constants/features-page";

export function TechStack() {
  return (
    <Section
      eyebrow="Technology Stack"
      title={
        <>
          Best-in-class tools. <span className="text-gradient">Maximum impact.</span>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {TECH_STACK.map((tool, i) => (
          <FadeUp key={tool} delay={i * 0.04}>
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="surface-card group relative overflow-hidden rounded-2xl px-5 py-6 text-center"
            >
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(182,255,161,0.12), transparent 70%)",
                  boxShadow: "inset 0 0 30px rgba(182,255,161,0.05)",
                }}
              />
              <span className="relative text-sm font-semibold tracking-tight text-foreground/90 transition-colors group-hover:text-neon">
                {tool}
              </span>
              <div
                className="absolute bottom-0 left-0 h-px w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "var(--gradient-highlight)" }}
              />
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
