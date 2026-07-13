"use client";

import { motion } from "framer-motion";

import { FEATURES_METRICS } from "@/constants/features-page";
import { Counter } from "@/components/shared/counter";
import { FadeUp } from "@/components/shared/section";

export function PerformanceMetrics() {
  return (
    <section id="performance-metrics" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <div className="surface-card relative overflow-hidden rounded-3xl p-10 lg:p-14">
            <div
              className="absolute -top-24 left-1/4 h-64 w-[420px] rounded-full opacity-30 blur-3xl"
              style={{ background: "radial-gradient(closest-side, #B6FFA1, transparent 70%)" }}
            />
            <div
              className="absolute -bottom-24 right-0 h-64 w-[420px] rounded-full opacity-30 blur-3xl"
              style={{ background: "radial-gradient(closest-side, #FF5C00, transparent 70%)" }}
            />

            <div className="relative mb-12 text-center">
              <div className="text-xs uppercase tracking-[0.2em] text-neon">
                Performance Metrics
              </div>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Numbers that <span className="text-gradient">speak for themselves.</span>
              </h2>
            </div>

            <div className="relative grid grid-cols-2 gap-10 md:grid-cols-4">
              {FEATURES_METRICS.map((metric, i) => (
                <FadeUp key={metric.label} delay={i * 0.08}>
                  <motion.div whileHover={{ scale: 1.03 }} className="text-center">
                    <div className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                      {metric.suffix === "M+" ? (
                        <>
                          <Counter to={metric.n} />
                          <span className="text-gradient">{metric.suffix}</span>
                        </>
                      ) : metric.suffix === "%" ? (
                        <>
                          <Counter to={metric.n} />
                          <span className="text-gradient">{metric.suffix}</span>
                        </>
                      ) : (
                        <>
                          <Counter to={metric.n} />
                          <span className="text-gradient">{metric.suffix}</span>
                        </>
                      )}
                    </div>
                    <div className="mt-3 text-sm text-foreground/60">{metric.label}</div>
                  </motion.div>
                </FadeUp>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
