"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

import { WHY_CHOOSE_ITEMS } from "@/constants/about";
import { FadeUp, Section } from "@/components/shared/section";

export function WhyChoose() {
  return (
    <Section
      eyebrow="Why Choose Peak Reach Digital"
      title={
        <>
          A partner built for <span className="text-gradient">ambitious growth.</span>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeUp>
          <p className="text-lg leading-relaxed text-foreground/70">
            We&apos;re not another agency sending monthly PDFs. Peak Reach Digital embeds senior
            operators into your growth motion — shipping weekly, reporting transparently, and
            optimizing relentlessly until the numbers move.
          </p>
          <div
            className="mt-8 hidden aspect-[4/3] overflow-hidden rounded-3xl border border-white/5 lg:block"
            style={{
              background: "linear-gradient(135deg, #131B3D 0%, #0a3d24 50%, #131B3D 100%)",
            }}
          >
            <div className="grid-bg flex h-full items-center justify-center opacity-40">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="text-6xl font-bold text-gradient opacity-30"
              >
                PR
              </motion.div>
            </div>
          </div>
        </FadeUp>

        <div className="grid gap-4">
          {WHY_CHOOSE_ITEMS.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="surface-card group flex gap-4 rounded-2xl p-5"
              >
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-neon/10"
                >
                  <Check className="h-5 w-5 text-neon" />
                </motion.div>
                <div>
                  <h3 className="font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-1 text-sm text-foreground/65">{item.desc}</p>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  );
}
