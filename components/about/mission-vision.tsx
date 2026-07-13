"use client";

import { motion } from "framer-motion";

import { MISSION_VISION } from "@/constants/about";
import { FadeUp, Section } from "@/components/shared/section";

export function MissionVision() {
  const cards = [MISSION_VISION.mission, MISSION_VISION.vision];

  return (
    <Section
      eyebrow="Mission & Vision"
      title={
        <>
          Where we&apos;re headed. <span className="text-gradient">Why we exist.</span>
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-2">
        {cards.map((card, i) => (
          <FadeUp key={card.title} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group relative overflow-hidden rounded-3xl p-8 lg:p-10"
            >
              <div
                className="absolute -top-20 -right-20 h-52 w-52 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-50"
                style={{
                  background:
                    i === 0
                      ? "radial-gradient(closest-side, #B6FFA1, transparent 70%)"
                      : "radial-gradient(closest-side, #FF5C00, transparent 70%)",
                }}
              />
              <div className="relative">
                <motion.div
                  whileHover={{ rotate: [0, -6, 6, 0], scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/5"
                >
                  <card.icon className="h-6 w-6 text-neon" />
                </motion.div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{card.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-foreground/70">{card.desc}</p>
              </div>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
