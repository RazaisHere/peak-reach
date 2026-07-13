"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

import { FadeUp, Section } from "@/components/shared/section";
import { FEATURES_PROCESS } from "@/constants/features-page";

export function HowWeWork() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <Section
      id="how-we-work"
      eyebrow="How We Work"
      title={
        <>
          A proven process. <span className="text-gradient">Repeatable results.</span>
        </>
      }
    >
      <FadeUp>
        <div
          ref={scrollRef}
          className="relative -mx-6 hidden overflow-x-auto px-6 pb-4 sm:block [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="relative flex min-w-max gap-0">
            <div className="absolute top-8 right-8 left-8 h-px bg-white/10" aria-hidden />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-8 right-8 left-8 h-px origin-left"
              style={{ background: "var(--gradient-highlight)" }}
            />

            {FEATURES_PROCESS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="relative w-[180px] shrink-0 px-3 sm:w-[200px]"
              >
                <motion.div
                  whileInView={{ scale: [0.6, 1.15, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="relative z-10 mx-auto grid h-16 w-16 place-items-center rounded-full border border-white/10 bg-[#0B1230]"
                >
                  <span className="text-lg font-semibold text-neon">{step.step}</span>
                  <span
                    className="absolute inset-0 -z-10 rounded-full opacity-50 blur-xl"
                    style={{
                      background: "radial-gradient(circle, #B6FFA1, transparent 70%)",
                    }}
                  />
                </motion.div>

                <div className="surface-card mt-6 rounded-2xl p-4 text-center">
                  <h3 className="font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-foreground/65">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:hidden">
          {FEATURES_PROCESS.map((step, i) => (
            <FadeUp key={step.step} delay={i * 0.06}>
              <div className="surface-card flex gap-4 rounded-2xl p-5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-[#0B1230] text-sm font-semibold text-neon">
                  {step.step}
                </div>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm text-foreground/65">{step.desc}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </FadeUp>
    </Section>
  );
}
