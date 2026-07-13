"use client";

import { ABOUT_ACHIEVEMENTS } from "@/constants/about";
import { Counter } from "@/components/shared/counter";
import { FadeUp } from "@/components/shared/section";

export function Achievements() {
  return (
    <section id="achievements" className="py-24">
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
            <div className="relative mb-10 text-center">
              <div className="text-xs uppercase tracking-[0.2em] text-neon">Achievements</div>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Numbers that <span className="text-gradient">speak for themselves.</span>
              </h2>
            </div>
            <div className="relative grid grid-cols-2 gap-10 md:grid-cols-4">
              {ABOUT_ACHIEVEMENTS.map((s, i) => (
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
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
