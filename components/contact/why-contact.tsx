"use client";

import { motion } from "framer-motion";

import { WHY_CONTACT } from "@/constants/contact";
import { FadeUp, Section } from "@/components/shared/section";

export function WhyContact() {
  return (
    <Section
      eyebrow="Why Contact Us"
      title={
        <>
          Start with clarity. <span className="text-gradient">Leave with a plan.</span>
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-3">
        {WHY_CONTACT.map((item, i) => (
          <FadeUp key={item.title} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group relative h-full overflow-hidden rounded-3xl p-8"
            >
              <div
                className="absolute -top-20 -right-20 h-52 w-52 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                style={{
                  background: `radial-gradient(closest-side, ${item.color}, transparent 70%)`,
                }}
              />
              <div className="relative">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                  whileHover={{ scale: 1.1, rotate: [0, -6, 6, 0] }}
                  className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/5"
                >
                  <item.icon className="h-6 w-6" style={{ color: item.color }} />
                </motion.div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-foreground/70">{item.desc}</p>
              </div>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
