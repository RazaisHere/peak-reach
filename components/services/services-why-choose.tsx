"use client";

import { motion } from "framer-motion";

import { SERVICES_WHY_CHOOSE } from "@/constants/services-page";
import { FadeUp, Section } from "@/components/shared/section";

export function ServicesWhyChoose() {
  return (
    <Section
      eyebrow="Why Choose Peak Reach Digital"
      title={
        <>
          Enterprise quality. <span className="text-gradient">Agency agility.</span>
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES_WHY_CHOOSE.map((item, i) => (
          <FadeUp key={item.title} delay={i * 0.06}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group relative h-full overflow-hidden rounded-2xl p-6"
            >
              <div
                className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                style={{
                  background: `radial-gradient(closest-side, ${item.color}, transparent 70%)`,
                }}
              />
              <div className="relative flex gap-4">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5"
                >
                  <item.icon className="h-5 w-5" style={{ color: item.color }} />
                </motion.div>
                <div>
                  <h3 className="font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm text-foreground/65">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
