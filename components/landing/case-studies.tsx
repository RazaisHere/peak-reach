"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { CardImage } from "@/components/shared/card-image";
import { CASE_STUDIES } from "@/constants/cases";
import { PLACEHOLDER_IMAGES } from "@/constants/placeholders";
import { FadeUp, Section } from "@/components/shared/section";

const CASE_IMAGES = [
  PLACEHOLDER_IMAGES.growth,
  PLACEHOLDER_IMAGES.ecommerce,
  PLACEHOLDER_IMAGES.analytics,
];

export function CaseStudies() {
  return (
    <Section
      id="cases"
      eyebrow="Case Studies"
      title={
        <>
          Real brands. <span className="text-gradient">Real compounding growth.</span>
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CASE_STUDIES.map((c, i) => (
          <FadeUp key={c.title} delay={i * 0.08}>
            <motion.a
              href="#cases"
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group relative block h-full overflow-hidden rounded-3xl p-6"
            >
              <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl border border-white/5">
                <CardImage
                  src={CASE_IMAGES[i] ?? PLACEHOLDER_IMAGES.growth}
                  alt={c.title}
                  className="absolute inset-0 rounded-2xl"
                />
                <div className="absolute inset-x-6 bottom-5 z-10 flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[11px] uppercase tracking-widest text-foreground/80 backdrop-blur">
                    {c.tag}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-white/80 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
              <h3 className="text-lg font-semibold leading-snug">{c.title}</h3>
              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/5 pt-5">
                {c.metrics.map((m) => (
                  <div key={m.k}>
                    <div className="text-[10px] uppercase tracking-widest text-foreground/50">
                      {m.k}
                    </div>
                    <div className="mt-1 text-lg font-semibold text-gradient">{m.v}</div>
                  </div>
                ))}
              </div>
            </motion.a>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
