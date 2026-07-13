"use client";

import { motion } from "framer-motion";

import { ABOUT_HIGHLIGHTS } from "@/constants/about";
import { FadeUp, Section } from "@/components/shared/section";

export function OurStory() {
  return (
    <Section
      id="story"
      eyebrow="Our Story"
      title={
        <>
          Built on trust. <span className="text-gradient">Driven by results.</span>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeUp>
          <div className="space-y-5 text-foreground/70">
            <p className="text-lg leading-relaxed">
              Peak Reach Digital was founded with a clear mission: to help businesses grow through
              transparent, data-driven marketing strategies that deliver real, measurable outcomes.
            </p>
            <p className="leading-relaxed">
              What started as a small team of senior marketers has grown into a full-stack growth
              partner trusted by ambitious brands across SaaS, DTC, fintech, and beyond. We believe
              great marketing should be accountable — every dollar spent should move the needle on
              pipeline, revenue, and retention.
            </p>
            <p className="leading-relaxed">
              Today, we combine creative excellence with rigorous analytics to build compounding
              growth systems for our clients. We don&apos;t chase vanity metrics — we engineer
              outcomes that your leadership team can stand behind.
            </p>
          </div>
        </FadeUp>

        <div className="grid gap-4 sm:grid-cols-2">
          {ABOUT_HIGHLIGHTS.map((item, i) => (
            <FadeUp key={item.label} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="surface-card h-full rounded-2xl p-5"
              >
                <div className="text-sm font-semibold text-neon">{item.label}</div>
                <p className="mt-2 text-sm text-foreground/65">{item.desc}</p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  );
}
