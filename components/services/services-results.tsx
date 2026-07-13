"use client";

import { motion } from "framer-motion";

import { SERVICES_RESULTS } from "@/constants/services-page";
import { Counter } from "@/components/shared/counter";
import { FadeUp } from "@/components/shared/section";

const PROGRESS_METRICS = [
  { label: "SEO Performance", pct: 92 },
  { label: "Paid Media ROAS", pct: 88 },
  { label: "Content Engagement", pct: 76 },
  { label: "Conversion Rate", pct: 84 },
];

export function ServicesResults() {
  return (
    <section id="services-results" className="py-24">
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
              <div className="text-xs uppercase tracking-[0.2em] text-neon">Results</div>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Outcomes that <span className="text-gradient">compound.</span>
              </h2>
            </div>

            <div className="relative grid grid-cols-2 gap-10 md:grid-cols-4">
              {SERVICES_RESULTS.map((s, i) => (
                <FadeUp key={s.label} delay={i * 0.08}>
                  <div className="text-center">
                    <div className="text-5xl font-semibold tracking-tight sm:text-6xl">
                      <Counter to={s.n} />
                      <span className="text-gradient">{s.suffix}</span>
                    </div>
                    <div className="mt-3 text-sm text-foreground/60">{s.label}</div>
                  </div>
                </FadeUp>
              ))}
            </div>

            <div className="relative mt-12 grid gap-4 sm:grid-cols-2">
              {PROGRESS_METRICS.map((metric, i) => (
                <FadeUp key={metric.label} delay={0.3 + i * 0.08}>
                  <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4">
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-foreground/70">{metric.label}</span>
                      <span className="font-medium text-neon">{metric.pct}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${metric.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full"
                        style={{ background: "var(--gradient-highlight)" }}
                      />
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
