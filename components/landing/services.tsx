"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { SERVICES } from "@/constants/services";
import { FadeUp, Section } from "@/components/shared/section";

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title={
        <>
          A full-stack growth partner.{" "}
          <span className="text-gradient">One team, every channel.</span>
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <FadeUp key={s.title} delay={i * 0.05}>
            <motion.a
              href="#services"
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="surface-card group relative block h-full overflow-hidden rounded-2xl p-6"
            >
              <div
                className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
                style={{ background: "radial-gradient(closest-side, #B6FFA1, transparent 70%)" }}
              />
              <div className="relative">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5 transition-transform duration-500 group-hover:scale-110">
                  <s.icon className="h-5 w-5 text-neon" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm text-foreground/70">{s.desc}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-neon">
                  Explore
                  <motion.span className="inline-block" initial={false} whileHover={{ x: 4 }}>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </motion.span>
                </div>
              </div>
            </motion.a>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
