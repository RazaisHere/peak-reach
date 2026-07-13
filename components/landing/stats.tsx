"use client";

import { STATS } from "@/constants/stats";
import { Counter } from "@/components/shared/counter";
import { FadeUp } from "@/components/shared/section";

export function Stats() {
  return (
    <section id="stats" className="py-24">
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
            <div className="relative grid grid-cols-2 gap-10 md:grid-cols-4">
              {STATS.map((s, i) => (
                <FadeUp key={s.label} delay={i * 0.08}>
                  <div>
                    <div className="text-5xl font-semibold tracking-tight sm:text-6xl">
                      <Counter to={s.n} />
                      <span className="text-gradient">{s.suffix}</span>
                    </div>
                    <div className="mt-3 text-sm text-foreground/60">{s.label}</div>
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
