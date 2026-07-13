"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

import { PROCESS_STEPS } from "@/constants/process";
import { FadeUp, Section } from "@/components/shared/section";

export function AboutProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 30%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  return (
    <Section
      id="about-process"
      eyebrow="Our Process"
      title={
        <>
          From discovery to <span className="text-gradient">compounding growth.</span>
        </>
      }
    >
      <div ref={ref} className="relative mx-auto max-w-5xl">
        <div className="pointer-events-none absolute top-0 left-6 h-full w-px bg-white/8 md:left-1/2 md:-translate-x-1/2" />
        <motion.div
          style={{ scaleY: lineScale, transformOrigin: "top" }}
          className="pointer-events-none absolute top-0 left-6 h-full w-px md:left-1/2 md:-translate-x-1/2"
        >
          <div className="h-full w-px" style={{ background: "var(--gradient-highlight)" }} />
        </motion.div>

        <div className="space-y-14">
          {PROCESS_STEPS.map((s, i) => {
            const left = i % 2 === 0;
            return (
              <FadeUp key={s.title} delay={i * 0.08}>
                <div className="relative grid grid-cols-1 items-center gap-6 md:grid-cols-2">
                  <div className="absolute left-6 -translate-x-1/2 md:left-1/2">
                    <motion.div
                      whileInView={{ scale: [0.6, 1.15, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="relative grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-[#0B1230]"
                    >
                      <s.icon className="h-5 w-5 text-neon" />
                      <span
                        className="absolute inset-0 -z-10 rounded-full opacity-60 blur-xl"
                        style={{
                          background: "radial-gradient(circle, #B6FFA1, transparent 70%)",
                        }}
                      />
                    </motion.div>
                  </div>

                  <div
                    className={`pl-16 md:pl-0 ${left ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}
                  >
                    <div className="surface-card inline-block max-w-md rounded-2xl p-6">
                      <div className="text-xs uppercase tracking-widest text-neon">
                        Step {i + 1}
                      </div>
                      <div className="mt-2 text-xl font-semibold tracking-tight">{s.title}</div>
                      <p className="mt-2 text-sm text-foreground/70">{s.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
