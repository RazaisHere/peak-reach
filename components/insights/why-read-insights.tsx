"use client";

import { motion } from "framer-motion";

import { WHY_READ_INSIGHTS } from "@/constants/insights";
import { FadeUp, Section } from "@/components/shared/section";

export function WhyReadInsights() {
  return (
    <Section
      eyebrow="Why Read Our Insights"
      title={
        <>
          Authority you can <span className="text-gradient">act on.</span>
        </>
      }
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_READ_INSIGHTS.map((item, i) => (
          <FadeUp key={item.title} delay={i * 0.06}>
            <motion.div
              whileHover={{ y: -6 }}
              className="surface-card group h-full rounded-2xl p-6"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.4 }}
                className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5"
              >
                <item.icon className="h-5 w-5" style={{ color: item.color }} />
              </motion.div>
              <h3 className="mt-5 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-foreground/65">{item.desc}</p>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
