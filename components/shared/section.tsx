"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import type { SectionProps } from "@/types/landing";

export function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <section id={id} className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <div className="mb-14 max-w-3xl">
            <div className="text-xs uppercase tracking-[0.2em] text-neon">{eyebrow}</div>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
              {title}
            </h2>
          </div>
        </FadeUp>
        {children}
      </div>
    </section>
  );
}

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
}

export function FadeUp({ children, delay = 0 }: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
