"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { SERVICES_TESTIMONIALS } from "@/constants/services-page";
import { FadeUp, Section } from "@/components/shared/section";

export function ServicesTestimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % SERVICES_TESTIMONIALS.length), 7000);
    return () => clearInterval(t);
  }, []);

  const current = SERVICES_TESTIMONIALS[i];

  const prev = () =>
    setI((v) => (v - 1 + SERVICES_TESTIMONIALS.length) % SERVICES_TESTIMONIALS.length);
  const next = () => setI((v) => (v + 1) % SERVICES_TESTIMONIALS.length);

  return (
    <Section
      eyebrow="Client Testimonials"
      title={
        <>
          Trusted by <span className="text-gradient">ambitious brands.</span>
        </>
      }
    >
      <div className="mx-auto max-w-4xl">
        <FadeUp>
          <div className="surface-card relative overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-14">
            <Quote className="absolute top-8 right-8 h-20 w-20 text-neon/10" aria-hidden />

            <div className="absolute top-8 left-8 flex gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-foreground/70 transition hover:border-neon/40 hover:text-neon"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-foreground/70 transition hover:border-neon/40 hover:text-neon"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="pt-12"
              >
                <div className="flex gap-1 text-neon" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <p className="mt-6 text-xl font-medium leading-snug tracking-tight sm:text-2xl lg:text-3xl">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <div
                    className="grid h-14 w-14 place-items-center rounded-full text-sm font-bold text-[#090E24]"
                    style={{ background: current.gradient }}
                    aria-hidden
                  >
                    {current.initial}
                  </div>
                  <div>
                    <div className="font-semibold">{current.name}</div>
                    <div className="text-sm text-foreground/60">
                      {current.role} · <span className="text-neon">{current.company}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-center gap-2" role="tablist">
              {SERVICES_TESTIMONIALS.map((_, k) => (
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
