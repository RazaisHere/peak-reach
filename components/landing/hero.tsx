"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { HERO_AVATAR_COLORS, HERO_AVATAR_INITIALS, HERO_ROTATING_PHRASES } from "@/constants/hero";
import { MagneticButton } from "@/components/shared/magnetic-button";

import { HeroDashboard } from "./hero-dashboard";

export function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % HERO_ROTATING_PHRASES.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-foreground/80"
          >
            <Sparkles className="h-3.5 w-3.5 text-neon" />
            <span>Award-winning growth marketing agency</span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
            }}
            className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[76px]"
          >
            {["Accelerate Your", "Digital Potential."].map((line, i) => (
              <motion.span
                key={line}
                variants={{
                  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
                  show: { opacity: 1, y: 0, filter: "blur(0)" },
                }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {i === 1 ? <span className="text-gradient">{line}</span> : line}
              </motion.span>
            ))}
          </motion.h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
            <span className="text-foreground/60">We deliver</span>
            <span className="relative mt-1 inline-block h-[1.25em] min-w-[260px] overflow-hidden sm:mt-1.5">
              <AnimatePresence mode="wait">
                <motion.span
                  key={idx}
                  initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center text-gradient"
                >
                  {HERO_ROTATING_PHRASES[idx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70"
          >
            We help ambitious brands generate more traffic, leads, and revenue through data-driven
            digital marketing strategies that deliver measurable growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <MagneticButton>
              <a href="#cta" className="btn-primary">
                Book Strategy Call <ArrowRight className="h-4 w-4" />
              </a>
            </MagneticButton>
            <a href="#services" className="btn-ghost hover:bg-white/5">
              Explore Services <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-10 flex items-center gap-5 text-xs text-foreground/50"
          >
            <div className="flex -space-x-2">
              {HERO_AVATAR_COLORS.map((c, i) => (
                <span
                  key={c}
                  className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#090E24] text-[10px] font-semibold text-[#090E24]"
                  style={{ background: c }}
                >
                  {HERO_AVATAR_INITIALS[i]}
                </span>
              ))}
            </div>
            <span>
              <span className="text-foreground">240+</span> founders trust Peak Reach
            </span>
          </motion.div>
        </div>

        <HeroDashboard />
      </div>
    </section>
  );
}
