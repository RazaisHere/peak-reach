"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { TESTIMONIALS } from "@/constants/testimonials";
import { FadeUp, Section } from "@/components/shared/section";

export function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);

  const q = TESTIMONIALS[i];

  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title={
        <>
          Words from the <span className="text-gradient">founders we grow.</span>
        </>
      }
    >
      <div className="mx-auto max-w-4xl">
        <FadeUp>
          <div className="surface-card relative overflow-hidden rounded-3xl p-10 lg:p-14">
            <Quote className="absolute top-8 right-8 h-24 w-24 text-neon/10" aria-hidden />
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex gap-1 text-neon" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-6 text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
                  &ldquo;{q.q}&rdquo;
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div
                    className="grid h-12 w-12 place-items-center rounded-full text-sm font-semibold text-[#090E24]"
                    style={{ background: "var(--gradient-highlight)" }}
                    aria-hidden
                  >
                    {q.initial}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{q.name}</div>
                    <div className="text-xs text-foreground/60">
                      {q.role} · <span className="text-neon">{q.company}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center gap-2" role="tablist" aria-label="Testimonials">
              {TESTIMONIALS.map((_, k) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={k === i}
                  onClick={() => setI(k)}
                  aria-label={`Show testimonial ${k + 1}`}
                  className="h-1.5 rounded-full transition-all"
                  style={{
                    width: k === i ? 36 : 16,
                    background: k === i ? "var(--gradient-highlight)" : "rgba(255,255,255,0.15)",
                  }}
                />
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </Section>
  );
}
