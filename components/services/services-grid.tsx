"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

import { SERVICES_DETAILED } from "@/constants/services-page";
import { FadeUp, Section } from "@/components/shared/section";

export function ServicesGrid() {
  return (
    <Section
      id="services-grid"
      eyebrow="What We Offer"
      title={
        <>
          Eight channels. <span className="text-gradient">One growth engine.</span>
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-2">
        {SERVICES_DETAILED.map((service, i) => (
          <FadeUp key={service.id} delay={i * 0.05}>
            <motion.article
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="surface-card group relative h-full overflow-hidden rounded-3xl p-8"
            >
              <motion.div
                className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(182,255,161,0.06), transparent 50%, rgba(255,92,0,0.06))",
                }}
              />
              <div
                className="absolute -top-20 -right-20 h-52 w-52 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-50"
                style={{
                  background: `radial-gradient(closest-side, ${service.color}, transparent 70%)`,
                }}
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: [0, -4, 4, 0] }}
                    transition={{ duration: 0.5 }}
                    className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/5"
                  >
                    <service.icon className="h-6 w-6" style={{ color: service.color }} />
                  </motion.div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-widest text-foreground/50">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-tight lg:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2 text-sm text-foreground/80"
                    >
                      <Check className="h-4 w-4 shrink-0 text-neon" />
                      {benefit}
                    </li>
                  ))}
                </ul>

                <motion.a
                  href="/contact"
                  whileHover={{ x: 4 }}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-neon transition-colors hover:text-foreground"
                >
                  Learn More
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>
              </div>

              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "var(--gradient-highlight)" }}
              />
            </motion.article>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
